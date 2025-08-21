<?php

namespace App\Controller;

use App\Entity\Examination;
use App\Entity\User;
use App\Repository\CalendarSettingRepository;
use App\Repository\ExaminationRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\BrowserKit\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class SlotsController extends AbstractController
{
    // Свободные слоты для записи
    #[Route('api/hr/slots', name: 'app_hr_slots', methods: ['GET'])]
    #[IsGranted('ROLE_HR')]
    public function slotsList(
        #[CurrentUser] ?User $user,
        CalendarSettingRepository $repo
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

}
