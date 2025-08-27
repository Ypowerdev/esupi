<?php

namespace App\Controller;

use App\Entity\Role;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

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
    #[IsGranted('IS_AUTHENTICATED_FULLY')]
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
    #[IsGranted('IS_AUTHENTICATED_FULLY')]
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

            $availabilityReadable = $this->formatAvailability($u->getAvailability());

            $data[] = [
                'id'           => $u->getId(),
                'username'     => $u->getUsername(),
                'email'        => $u->getEmail(),
                'fullname'     => $u->getFullName(),
                'phone'        => $u->getPhone(),
                'availability' => $availabilityReadable,
                'availability_raw' => $u->getAvailability(), // сырые данные на всякий случай
                'department'   => $dept ? [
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

    private function formatAvailability(array $availability): string
    {
        if (empty($availability)) {
            return 'Нет данных о доступности';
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

        $formatted = [];
        foreach ($availability as $day => $value) {
            $dayName = $daysMapping[$day] ?? $day;
            $formatted[] = sprintf('%s: %d', $dayName, $value);
        }

        return implode(', ', $formatted);
    }


}