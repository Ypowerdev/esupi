<?php

namespace App\Controller;

use App\Entity\Candidate;
use App\Entity\User;
use App\Repository\DepartmentRepository;
use App\Repository\SubDeptRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class HrCandidateController extends AbstractController
{
    #[Route('api/hr/candidate', name: 'app_hr_candidate_create', methods: ['POST'])]
    #[IsGranted('ROLE_HR')]
    public function createCandidate(
        Request $request,
        EntityManagerInterface $em,
        DepartmentRepository $departmentRepo,
        SubDeptRepository $subDeptRepo,
        ?User $currentUser
    ): JsonResponse {
        if (!$currentUser) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $requiredFields = [
            'first_name',
            'second_name',
            'birth_date',
            'resume_path',
            'employer',
            'department_id',
            'sub_depts_id'
        ];

        foreach ($requiredFields as $field) {
            if (empty($data[$field])) {
                return $this->json(['error' => "Field '$field' is required"], 400);
            }
        }

        $data =  json_decode($request->getContent(), true);

        $department = $departmentRepo->find($data['department_id']);
        if (!$department) {
            return $this->json(['error' => 'Invalid department_id'], 400);
        }

        $subDept = $subDeptRepo->find($data['sub_depts_id']);
        if (!$subDept) {
            return $this->json(['error' => 'Invalid sub_depts_id'], 400);
        }

        try {
            $candidate = new Candidate();
            $candidate->setFirstName($data['first_name']);
            $candidate->setSecondName($data['second_name']);
            $candidate->setMiddleName($data['middle_name'] ?? '');
            $candidate->setBirthDate(new \DateTime($data['birth_date']));
            $candidate->setResumePath($data['resume_path']);
            $candidate->setDepartment($department);
            $candidate->setSubDept($subDept);
            $candidate->setCreatedBy($currentUser);

            $em->persist($candidate);
            $em->flush();

            return $this->json([
                'status' => 'success',
                'data' => [
                    'id' => $candidate->getId(),
                ]
            ]);
        } catch (\Exception $e) {
            return $this->json(['error' => 'Failed to create candidate', 'details' => $e->getMessage()], 500);
        }
    }
}
