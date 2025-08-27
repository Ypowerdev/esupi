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
use App\Security\Voter\CandidatesListVoter;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class IntervieweesController extends AbstractController
{
    #[Route('/api/interviewees', name: 'app_interviewees', methods: ['GET'])]
    #[IsGranted(CandidatesListVoter::ATTRIBUTE, message: 'Недостаточно прав.')]
    public function candidatesList(
        #[CurrentUser] ?User $user,
        UserRepository $repo,
        ExaminationRepository $examRepo,
        Security $security
    ): Response {

        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $scheduledCandidates = match (true) {
            $security->isGranted('ROLE_ADMIN'),
            $security->isGranted('ROLE_CURATOR'),
            $security->isGranted('ROLE_SECURITY')
            => $examRepo->findCandidatesAll(),

            $security->isGranted('ROLE_HR')
            => $examRepo->findCandidatesForHr($user->getId()),

            $security->isGranted('ROLE_POLYGRAPHOLOGIST')
            => $examRepo->findCandidatesForPoly($user->getId()),
        };

        return $this->json(['status' => 'success', 'data' => $scheduledCandidates]);


    }
}
