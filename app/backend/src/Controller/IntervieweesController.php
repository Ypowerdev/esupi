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

final class IntervieweesController extends AbstractController
{
    #[Route('api/interviewees', name: 'app_interviewees', methods: ['GET'])]
    #[IsGranted('ROLE_HR')]
    public function candidatesList(
        #[CurrentUser] ?User $user,
        UserRepository $repo,
        ExaminationRepository $examRepo
    ): Response {

        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $userId = $user->getId();

        $scheduledCandidates = $examRepo->findCandidatesForHr($userId);

        return $this->json(['status' => 'success', 'data' => $scheduledCandidates]);


    }
}
