<?php

namespace App\Controller;

use App\Entity\Examination;
use App\Entity\User;
use App\Repository\ExaminationRepository;
use App\Repository\UserRepository;
use Symfony\Bridge\Doctrine\Attribute\MapEntity;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use App\Security\Voter\CandidatesListVoter;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class IntervieweesController extends AbstractController
{
    /**
     * Вывод созданных записей на полиграф
     * GET: /api/interviewees
     * @param User|null $user
     * @param UserRepository $repo
     * @param ExaminationRepository $examRepo
     * @param Security $security
     * @return Response
     */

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

    /**
     * Вывод записи на полиграф по id
     * GET: /api/interviewees/{id}
     * @param User|null $user
     * @param Security $security
     * @return Response
     */

#[Route('/api/interviewees/{id}', name: 'app_interviewees_id', methods: ['GET'])]
/*#[IsGranted(CandidatesListVoter::ATTRIBUTE, message: 'Недостаточно прав.')]*/
public function candidateInfo(
    #[MapEntity(id: 'id')] Examination $exam,
    #[CurrentUser] ?User $user,
    Security $security
): Response {

    $comment = match (true) {
        $security->isGranted('ROLE_CURATOR'),
        => $exam->getCuratorComment(),

        $security->isGranted('ROLE_HR')
        => $exam->getHrComment(),

        $security->isGranted('ROLE_POLYGRAPHOLOGIST')
        => $exam->getPolygraphComment(),

        $security->isGranted('ROLE_SECURITY')
        => $exam->getSecurityComment(),

    };

    $data = [
        'id' => $exam->getId(),
        'candidate' => [
            'id'       => $exam->getCandidate()->getId(),
            'fullName' => $exam->getCandidate()->getFullName(),
            'email'    => $exam->getCandidate()->getEmail(),
            'phone' => $exam->getCandidate()->getPhoneNumber(),
            'resumeUrl' => $exam->getCandidate()->getResumeUrl(),
            'resumePath' => $exam->getCandidate()->getResumePath(),
            'birthDate' => $exam->getCandidate()->getBirthDate(),
            'department' => $exam->getDepartment()->getName(),
            /*'subDepartment' => $exam->getDepartment()->getChildren()->toArray(),*/
        ],
        'timeSlot' => [
            'id'    => $exam->getTimeSlot()->getId(),
            'title' => $exam->getTimeSlot()->getTitle(),
        ],
        'examinationDate' => $exam->getExaminationDate()?->format('Y-m-d'),
        'type' => [
            'id'    => $exam->getExaminationType()->getId(),
            'title' => $exam->getExaminationType()->getTitle(),
        ],
        'status' => $exam->getStatus(),
        'department' => [
            'id'   => $exam->getDepartment()->getId(),
            'name' => $exam->getDepartment()->getName(),
        ],
        'comment' => 'Не явился'
    ];

    return $this->json(['status' => 'success', 'data' => $data]);

}


}
