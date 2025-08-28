<?php

namespace App\Controller;

use App\Entity\User;
use App\Repository\ExaminationRepository;
use App\Repository\UserRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class RecordsController extends AbstractController
{
    #[Route('/api/available_weeks', name: 'app_available_records', methods: ['GET'])]
    #[IsGranted('ROLE_HR')]
    public function index(
        #[CurrentUser] ?User $user,
        ExaminationRepository $examinationRepository,
        UserRepository $userRepository,
    ): Response {

        $userId = $user->getId();
        $idDepartment = $user->getDepartment()?->getId();

        try {
            $availableRecords = $examinationRepository->getWeekAvailability($userId, $idDepartment);
        } catch (\Exception $e) {
            return  $this->json(['status' => 'error', 'message' => $e->getMessage()], 400);
        }

        return $this->json(['status' => 'success', 'data' => $availableRecords]);

    }

    /**
     * Получение свободных дней для записи для HR специалиста
     * GET: /api/available_days
     * @param User|null $user
     * @param ExaminationRepository $examinationRepository
     * @param UserRepository $userRepository
     * @return Response
     */

    // TODO: необходимо реализовать метод getDayAvailability
    #[Route('/api/available_days', name: 'app_available_days', methods: ['GET'])]
    #[IsGranted('ROLE_HR')]
    public function getHrAvailableDays(
        #[CurrentUser] ?User $user,
        ExaminationRepository $examinationRepository,
        UserRepository $userRepository,
    ): Response {

        $userId = $user->getId();
        $idDepartment = $user->getDepartment()?->getId();

        try {
            $availableRecords = $examinationRepository->getDayAvailability($userId, $idDepartment);
        } catch (\Exception $e) {
            return  $this->json(['status' => 'error', 'message' => $e->getMessage()], 400);
        }

        return $this->json(['status' => 'success', 'data' => $availableRecords]);

    }
}
