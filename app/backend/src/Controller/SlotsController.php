<?php

namespace App\Controller;

use App\Entity\AvailableSlot;
use App\Entity\Examination;
use App\Entity\User;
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
use Symfony\Component\HttpFoundation\Response;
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

    #[Route('api/request_slots', name: 'app_request_slots', methods: ['POST'])]
    public function requestAvailableSlots(
        Request $request,
        ValidatorInterface $validator,
        UserRepository $repo,
        TimeSlotRepository $timeSlotRepository,
        EntityManagerInterface $em,
    ): JsonResponse
    {
        $data = $request->toArray();

        if (json_last_error() !== JSON_ERROR_NONE || !is_array($data)) {
            return new JsonResponse([
                'error' => 'Invalid JSON data',
            ], JsonResponse::HTTP_BAD_REQUEST);
        }

        $userId = $data['user_id'] ?? null;
        $dateString = $data['date'] ?? null;
        $timeSlotId = $data['time_slot_id'] ?? null;

        $date = \DateTimeImmutable::createFromFormat('d-m-Y', $dateString );

        if (!$date) {
            throw new \InvalidArgumentException("Неверный формат даты, ожидается d-m-Y");
        }

        $user = $repo->find((int)$userId);

        if (!$user) {
            return new JsonResponse([
                'error' => 'User not found',
            ], JsonResponse::HTTP_NOT_FOUND);
        }

        $userId = $user->getId();

        $timeSlot = $timeSlotRepository->find((int)$timeSlotId);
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
            ->pending();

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
        ], JsonResponse::HTTP_CREATED);
    }

}
