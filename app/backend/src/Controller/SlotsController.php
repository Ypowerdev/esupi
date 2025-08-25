<?php

namespace App\Controller;

use App\Entity\AvailableSlot;
use App\Entity\Examination;
use App\Entity\User;
use App\Enum\SlotStatus;
use App\Repository\CalendarSettingRepository;
use App\Repository\ExaminationRepository;
use App\Repository\TimeSlotRepository;
use App\Repository\AvailableSlotRepository;
use App\Repository\UserRepository;
use Doctrine\DBAL\Exception\ConstraintViolationException;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Validator\ValidatorInterface;

final class SlotsController extends AbstractController
{
    // Свободные слоты для записи
    #[Route('api/hr/slots', name: 'app_hr_slots', methods: ['GET'])]
    #[IsGranted('ROLE_HR')]
    public function slotsList(
        #[CurrentUser] ?User $user,
        CalendarSettingRepository $repo,
        AvailableSlotRepository $as,
    ): JsonResponse
    {
        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $userId = $user->getId();

        $rows = $repo->findHrAvailableSlots($userId);

        $data = array_map(static function (array $r) {
            return [
                'date'        => $r['date'],
                'time_slot_id'=> (int)$r['time_slot_id'],
                'time_title'  => $r['time_title'],
            ];
        }, $rows);

        return $this->json([
            'status' => 'success',
            'data'   => $data,
        ]);
    }

    #[Route('api/examinations', name: 'app_examinations_by_role', methods: ['GET'])]
    public function examinationsList(
        #[CurrentUser] ?User $user,
        ExaminationRepository $repo
    ): JsonResponse
    {
        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $roles = $user->getRoles();

        if (in_array('ROLE_HR', $roles, true)) {
            // все экзаменации, где текущий пользователь — HR
            $exams = $repo->findAllByHrSpecialistId($user->getId());
        } elseif (in_array('ROLE_POLYGRAPHOLOGIST', $roles, true)) {
            // все экзаменации, где текущий пользователь — Полиграфолог
            $exams = $repo->findAllByPolygraphistId($user->getId());
        } else {
            return $this->json(['error' => 'Пользователь должен иметь роль HR или POLYGRAPHOLOGIST'], 403);
        }

        $data = array_map(static function (Examination $e): array {
            return [
                'id'                => $e->getId(),
                'date'              => $e->getCreatedAt()->format('Y-m-d'),
                'time_slot_id'      => $e->getTimeSlot()->getId(),
                'candidate_id'      => $e->getCandidate()->getId(),
                'candidate_name'    => $e->getCandidate()->getFullName(),
                'polygraphist_id'   => $e->getPolygraphist()->getId(),
                'polygraphist_name' => $e->getPolygraphist()->getFullName(),
                'department'        => $e->getDepartment()->getName(),
            ];
        }, $exams);

        return $this->json(['status' => 'success', 'data' => $data], 200, [],  ['json_encode_options' => JSON_UNESCAPED_UNICODE]);
    }

    #[Route('api/examinations/all', name: 'app_all_examinations', methods: ['GET'])]
    #[IsGranted('ROLE_CURATOR')]
    public function examinationsCuratorList(
        #[CurrentUser] ?User $user,
        ExaminationRepository $repo
    ): JsonResponse
    {
        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $exams = $repo->findAllExaminations();

        $data = array_map(static function (Examination $e): array {
            return [
                'id'                => $e->getId(),
                'date'              => $e->getCreatedAt()->format('Y-m-d'),
                'time_slot_id'      => $e->getTimeSlot()->getId(),
                'candidate_id'      => $e->getCandidate()->getId(),
                'candidate_name'    => $e->getCandidate()->getFullName(),
                'polygraphist_id'   => $e->getPolygraphist()->getId(),
                'polygraphist_name' => $e->getPolygraphist()->getFullName(),
                'department'        => $e->getDepartment()->getName(),
            ];
        }, $exams);

        return $this->json(['status' => 'success', 'data' => $data], 200, [],  ['json_encode_options' => JSON_UNESCAPED_UNICODE]);
    }



    /**
     * Отправка запроса на дополнительный слот
     * POST: api/request_slots
     * @param User|null $user
     * @param Request $request
     * @param ValidatorInterface $validator
     * @param UserRepository $repo
     * @param TimeSlotRepository $timeSlotRepository ,
     * @param EntityManagerInterface $em
     * @return JsonResponse
     */

    #[Route('api/request_slots', name: 'app_request_slots', methods: ['POST'])]
    #[IsGranted('ROLE_HR')]
    public function requestAvailableSlots(
        #[CurrentUser] ?User $user,
        Request $request,
        ValidatorInterface $validator,
        UserRepository $repo,
        TimeSlotRepository $timeSlotRepository,
        EntityManagerInterface $em,
    ): JsonResponse
    {
        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $data = $request->toArray();

        if (json_last_error() !== JSON_ERROR_NONE) {
            return new JsonResponse([
                'error' => 'Invalid JSON data',
            ], JsonResponse::HTTP_BAD_REQUEST);
        }

        $userId = (int)($data['user_id'] ?? null);
        $dateString = (string)($data['date'] ?? null);
        $timeSlotId = (int)($data['time_slot_id'] ?? null);

        $date = \DateTimeImmutable::createFromFormat('d-m-Y', $dateString );

        if (!$date) {
            throw new \InvalidArgumentException("Неверный формат даты, ожидается d-m-Y");
        }

        $user = $repo->find($userId);

        if (!$user) {
            return new JsonResponse([
                'error' => 'User not found',
            ], JsonResponse::HTTP_NOT_FOUND);
        }

        $timeSlot = $timeSlotRepository->find($timeSlotId);
        if (!$timeSlot) {
            return new JsonResponse([
                'error' => 'Time slot not found',
            ]);
        }

        $slot = (new AvailableSlot())
            ->setUser($user)
            ->setDate($date)
            ->setTimeSlot($timeSlot)
            ->setAvailable(false)
            ->setStatus(SlotStatus::PENDING);

        try {
            $em->persist($slot);
            $em->flush();
        } catch (UniqueConstraintViolationException $e) {
            return new JsonResponse([
                'error' => 'Slot already exists (unique constraint).',
            ], JsonResponse::HTTP_CONFLICT);
        } catch (ConstraintViolationException $e) {
            return new JsonResponse([
                'error' => 'Constraint violation.',
            ], JsonResponse::HTTP_BAD_REQUEST);
        } catch (\Throwable $e) {
            return new JsonResponse([
                'error' => 'Internal error.',
            ], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }

        return new JsonResponse([
            'id'           => $slot->getId(),
            'user_id'      => $user->getId(),
            'date'         => $date->format('Y-m-d'),
            'time_slot_id' => $timeSlot->getId(),
            'available'    => $slot->isAvailable(),
            'status'       => $slot->getStatus(),
        ], JsonResponse::HTTP_CREATED);
    }

    /**
     * Получение списка запрошенных слотов
     * GET: /api/requested_slots
     * @param User|null $user
     * @param EntityManagerInterface $em
     * @param AvailableSlotRepository $repo
     * @return JsonResponse
     */

    #[Route('api/requested_slots', name: 'app_requested_slots', methods: ['GET'])]
    #[isGranted('ROLE_CURATOR')]
    public function getRequestedSlots(
        #[CurrentUser] ?User $user,
        EntityManagerInterface $em,
        AvailableSlotRepository $repo,
    ): JsonResponse
    {
        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $repo = $em->getRepository(AvailableSlot::class);

        $slots = $repo->createQueryBuilder('s')
            ->where('s.available = :available')
            ->andWhere('s.status = :status')
            ->setParameter('available', false)
            ->setParameter('status', SlotStatus::PENDING)
            ->orderBy('s.date', 'ASC')
            ->addOrderBy('s.timeSlot', 'ASC')
            ->getQuery()
            ->getResult();


        $data = array_map(static function (AvailableSlot $e): array {
            return [
                'id'=> $e->getId(),
                'user_id' => $e->getUser()->getId(),
                'date' => $e->getDate()->format('Y-m-d'),
                'time_slot_id' => $e->getTimeSlot()->getId(),
                'status' => $e->getStatus(),
            ];
        }, $slots);

        return $this->json([
            'status' => 'success',
            'data' => $data
        ],
            200,
            [],
            ['json_encode_options' => JSON_UNESCAPED_UNICODE]
        );
    }

    /**
     * Обработка списка запрошенных слотов
     * GET: /api/process_slot
     * @param User|null $user
     * @param EntityManagerInterface $em
     * @param Request $request
     * @param AvailableSlotRepository $repo
     * @return JsonResponse
     */

    #[Route('api/process_slot', name: 'app_process_slot', methods: ['POST'])]
    /*#[IsGranted('ROLE_CURATOR')]*/
    public function setSlotStatus(
        #[CurrentUser] ?User $user,
        EntityManagerInterface $em,
        Request $request,
        AvailableSlotRepository $repo,
    ): JsonResponse {

        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        try {
            $data = $request->toArray();
        } catch (\Throwable $e) {
            return $this->json(['error' => 'Invalid JSON body'], 400);
        }

        $slotId    = (int)($data['slot_id'] ?? 0);
        $statusRaw = strtolower((string)($data['status'] ?? ''));

        if ($slotId <= 0 || $statusRaw === '') {
            return $this->json([
                'error' => 'Required: slot_id (int), status ("approved"|"rejected")'
            ], 400);
        }

        $slot = $repo->find($slotId);

        if (!$slot) {
            return $this->json(['error' => 'Slot not found'], 404);
        }

        if ($slot->getStatus() !== SlotStatus::PENDING) {
            return $this->json(['error' => 'Slot already processed'], 409);
        }

        try {
            $newStatus = SlotStatus::from($statusRaw);
        } catch (\ValueError $e) {
            return $this->json(['error' => 'Invalid status, must be "approved" or "rejected"'], 400);
        }

        $slot->setStatus($newStatus);
        $slot->setAvailable($newStatus === SlotStatus::APPROVED);

        $em->flush();

        return $this->json([
            'data' => [
                'id'          => $slot->getId(),
                'userId'      => $slot->getUser()->getId(),
                'date'        => $slot->getDate()->format('Y-m-d'),
                'timeSlotId'  => $slot->getTimeSlot()->getId(),
                'status'      => $slot->getStatus()->value,
                'available'   => $slot->isAvailable(),
            ]
        ]);
    }
}

