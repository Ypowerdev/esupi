<?php

namespace App\Controller;

use App\Entity\Role;
use App\Entity\User;
use App\Repository\DepartmentRepository;
use App\Security\Voter\HrListVoter;
use App\Security\Voter\PolyListVoter;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Validator\ValidatorInterface;

class UserController extends AbstractController
{
    #[Route('/api/user', name: 'api_user', methods: ['GET'])]
    #[IsGranted('IS_AUTHENTICATED_FULLY')]
    public function getCurrentUser(): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();

        if (!$user) {
            return $this->json(['status' => 'error', 'message' => 'Пользователь не найден'], 401);
        }

        return $this->json([
            'status' => 'success',
            'data' => [
                'id' => $user->getId(),
                'username' => $user->getUsername(),
                'email' => $user->getEmail(),
                'roles' => $user->getRoles(),
            ],
        ]);
    }

    #[Route('/api/hrusers', name: 'api_hrusers', methods: ['GET'])]
    #[IsGranted(HrListVoter::HR_LIST, message: 'Недостаточно прав.')]
    public function getHrSpecialists(
        EntityManagerInterface $em,
        #[CurrentUser] ?User $currentUser,
    ): JsonResponse
    {

        if (!$currentUser) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $hrRole = $em->getRepository(Role::class)->findOneBy(['name' => 'ROLE_HR']);
        if (!$hrRole) {
            return $this->json(['error' => 'Роль ROLE_HR не найдена'], 500);
        }

        $users = $em->createQueryBuilder()
            ->select('u', 'd')
            ->from(User::class, 'u')
            ->leftJoin('u.department', 'd')
            ->where('u.role = :role')
            ->setParameter('role', $hrRole)
            ->orderBy('u.username', 'ASC')
            ->getQuery()
            ->getResult();

        $data = [];
        foreach ($users as $u) {
            /** @var User $u */
            $dept = $u->getDepartment();

            $data[] = [
                'id'        => $u->getId(),
                'username'  => $u->getUsername(),
                'email'     => $u->getEmail(),
                'fullname'  => $u->getFullname(),
                'phone'     => $u->getPhone(),
                'department' => $dept ? [
                    'id'   => $dept->getId(),
                    'name' => $dept->getName(),
                ] : null,
            ];
        }

        return $this->json([
            'status' => 'success',
            'data'   => $data,
        ]);

    }

    #[Route('/api/polyusers', name: 'api_polyusers', methods: ['GET'])]
    #[IsGranted(PolyListVoter::POLY_LIST, message: 'Недостаточно прав.')]
    public function getPolySpecialists(
        EntityManagerInterface $em,
        #[CurrentUser] ?User $currentUser,
    ): JsonResponse
    {
        if (!$currentUser) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }
        $polyRole = $em->getRepository(Role::class)->findOneBy(['name' => 'ROLE_POLYGRAPHOLOGIST']);
        if (!$polyRole) {
            return $this->json(['error' => 'Роль ROLE_POLYGRAPHOLOGIST не найдена'], 500);
        }

        $users = $em->createQueryBuilder()
            ->select('u', 'd')
            ->from(User::class, 'u')
            ->leftJoin('u.department', 'd')
            ->where('u.role = :role')
            ->andWhere('u.isActive = :isActive')
            ->setParameter('role', $polyRole)
            ->setParameter('isActive', true)
            ->orderBy('u.username', 'ASC')
            ->getQuery()
            ->getResult();

        $data = [];
        foreach ($users as $u) {
            /** @var User $u */
            $dept = $u->getDepartment();

            $data[] = [
                'id'           => $u->getId(),
                'userName'     => $u->getUsername(),
                'email'        => $u->getEmail(),
                'fullName'     => $u->getFullName(),
                'phone'        => $u->getPhone(),
                'schedule' => $this->formatAvailability($u->getAvailability()),
                'department'   => $dept ? [
                    'id'   => $dept->getId(),
                    'name' => $dept->getName(),
                ] : null,
            ];
        }

        return $this->json([
            'status' => 'success',
            'data'   => $data,
        ], 200, [], [
        'json_encode_options' => JSON_UNESCAPED_UNICODE
    ]);

    }

    private function formatAvailability(array $availability): array
    {
        if (empty($availability)) {
            return [];
        }

        $daysMapping = [
            'Понедельник' => 'Понедельник',
            'Вторник'     => 'Вторник',
            'Среда'       => 'Среда',
            'Четверг'     => 'Четверг',
            'Пятница'     => 'Пятница',
            'Суббота'     => 'Суббота',
            'Воскресенье' => 'Воскресенье'
        ];

        $schedule = [];
        foreach ($availability as $day => $maxClients) {
            $dayName = $daysMapping[$day] ?? $day;
            $schedule[] = [
                'day' => $dayName,
                'maxClients' => (int)$maxClients
            ];
        }

        return $schedule;
    }

    #[Route('/api/user/create', name: 'app_user_create', methods: ['POST'])]
    public function createUser(
        Request $request,
        UserPasswordHasherInterface $passwordHasher,
        #[CurrentUser] ?User $currentUser,
        EntityManagerInterface $em,
        DepartmentRepository $depRep,
        ValidatorInterface $validator,
    ): JsonResponse {

        if (!$currentUser) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $data = json_decode($request->getContent(), true);

        $requiredFields = ['userName', 'email', 'fullName', 'password', 'role'];
        foreach ($requiredFields as $field) {
            if (!isset($data[$field]) || empty($data[$field])) {
                return $this->json(['error' => "Не заполнено обязательное поле: $field"], 400);
            }
        }

        $existingUser = $em->getRepository(User::class)->findOneBy(['email' => $data['email']]);

        if ($existingUser) {
            return $this->json(['error' => 'Пользователь с таким email уже существует'], 400);
        }

        $getRole = (int)$data['role'];
        if (!$getRole) {
            return $this->json(['error' => 'Не передан id роли']);
        }

        $role = $em->getRepository(Role::class)->findOneBy(['id' => $getRole]);
        if (!$role) {
            return $this->json(['error' => 'Роль не найдена'], 400);
        }

        $phone = $data['phone'] ?? null;
        if ($phone !== null) {
            $phoneViolations = $validator->validate($phone, [
                new \Symfony\Component\Validator\Constraints\Regex([
                    'pattern' => '/^\+?[0-9\-\s\(\)]+$/u',
                    'message' => 'Неверный формат телефона.',
                ]),
                new \Symfony\Component\Validator\Constraints\Length(['min' => 7, 'max' => 20,
                    'minMessage' => 'Телефон слишком короткий.',
                    'maxMessage' => 'Телефон слишком длинный.',
                ]),
            ]);
            if (count($phoneViolations) > 0) {
                return $this->json(['errors' => [['field' => 'phone', 'error' => $phoneViolations[0]->getMessage()]]], 422);
            }
        }

        $department = null;
        if (isset($data['subDepartment']) || isset($data['departmentId'])) {
            if (isset($data['subDepartment']) && $data['subDepartment'] !== '') {
                $departmentId = (int)$data['subDepartment'];
            } else {
                $departmentId = (int)$data['departmentId'];
            }

            $department = $depRep->find($departmentId);
            if (!$department) {
                return $this->json(['error' => 'Департамент не найден'], 400);
            }
        }

        $user = new User();
        $user->setUsername((string)$data['userName']);
        $user->setEmail((string)$data['email']);
        $user->setFullname((string)$data['fullName']);
        $user->setCreatedAt(new \DateTimeImmutable());
        if ($role->getName() === 'ROLE_HR') {
            $user->setDepartment($department);
        }
        $user->setRole($role);
        $user->setPhone($phone);
        $hashedPassword = $passwordHasher->hashPassword($user, (string)$data['password']);
        $user->setPassword($hashedPassword);

        // Если создаём полиграфолога, то парсим json с его доступностью на неделю
        if (isset($data['schedule']) && $role->getName() === 'ROLE_POLYGRAPHOLOGIST') {
            $this->processSchedule($user, $data['schedule'], $validator);
        }

        try {
            $em->persist($user);
            $em->flush();
        } catch (UniqueConstraintViolationException $e) {
            return $this->json([
                'error' => 'Пользователь с таким email уже существует. Сообщение об ошибке: ' . $e->getMessage()],
                400
            );
        }

        $responseData = ([
            'status' => 'success',
            'data' => [
                'id' => $user->getId(),
                'username' => $user->getUsername(),
                'email' => $user->getEmail(),
                'department' => $department?->getName(),
            ],
        ]);

        return $this->json($responseData, 201);

    }

    private function processSchedule(User $user, array $scheduleData, ValidatorInterface $validator): void
    {
        $availability = [];

        foreach ($scheduleData as $daySchedule) {
            if (!isset($daySchedule['day']) || !isset($daySchedule['maxClients'])) {
                continue;
            }

            $day = $daySchedule['day'];
            $maxClients = (int)$daySchedule['maxClients'];

            // Валидация дня недели
            $validDays = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
            if (!in_array($day, $validDays)) {
                continue;
            }

            // Валидация количества клиентов
            if ($maxClients < 1 || $maxClients > 10) {
                continue;
            }

            $availability[$day] = $maxClients;
        }

        $user->setAvailability($availability);
    }


}