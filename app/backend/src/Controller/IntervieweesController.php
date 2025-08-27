<?php

namespace App\Controller;

use App\Entity\User;
use App\Repository\ExaminationRepository;
use App\Repository\UserRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class IntervieweesController extends AbstractController
{
    #[Route('api/interviewees', name: 'app_interviewees', methods: ['GET'])]
    #[IsGranted('ROLE_HR')]
    #[IsGranted('ROLE_ADMIN')]
    #[IsGranted('ROLE_CURATOR')]
    #[IsGranted('ROLE_SECURITY')]
    #[IsGranted('ROLE_POLYGRAPHOLOGIST')]
    public function candidatesList(
        #[CurrentUser] ?User $user,
        UserRepository $repo,
        ExaminationRepository $examRepo,
        Security $security
    ): Response {

        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        if ($security->isGranted('ROLE_ADMIN') ||
            $security->isGranted('ROLE_CURATOR') ||
            $security->isGranted('ROLE_SECURITY')) {

            $scheduledCandidates = $examRepo->findCandidatesAll();

        } elseif ($security->isGranted('ROLE_HR')) {

            $scheduledCandidates = $examRepo->findCandidatesForHr($user->getId());

        } elseif ($security->isGranted('ROLE_POLYGRAPHOLOGIST')) {

            $scheduledCandidates = $examRepo->findCandidatesForPoly($user->getId());

        } else {
            return $this->json(['error' => 'Forbidden'], 403);
        }

        return $this->json(['status' => 'success', 'data' => $scheduledCandidates]);


    }
}
