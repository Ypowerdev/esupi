<?php

namespace App\Controller;

use App\Entity\User;
use App\Repository\ExaminationRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class RecordsController extends AbstractController
{
    #[Route('api/available_records', name: 'app_available_records', methods: ['GET'])]
    #[IsGranted('ROLE_HR')]
    public function index(
        #[CurrentUser] ?User $user,
        ExaminationRepository $examinationRepository
    ): Response {

        if (null === $user) {
            return $this->json([
                'status' => 'error',
                'message' => 'Неверное имя пользователя или пароль',
            ], Response::HTTP_UNAUTHORIZED);
        }

        $user = $this->getUser();
        $userId = $user->getId();
        $idDepartment = $user->getDepartment()->getId();

        try {
            $availableRecords = $examinationRepository->getWeekAvailability($userId, $idDepartment);
        } catch (\Exception $e) {
            return  $this->json(['status' => 'error', 'message' => $e->getMessage()], 400);
        }

        return $this->json(['status' => 'success', 'data' => $availableRecords]);

    }
}
