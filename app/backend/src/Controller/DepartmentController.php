<?php

namespace App\Controller;

use App\Repository\DepartmentRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class DepartmentController extends AbstractController
{
    #[Route('api/departments', name: 'app_department', methods: ['GET'])]

    public function index(DepartmentRepository $repo): JsonResponse
    {
        return new JsonResponse($repo->findTreeAsArray());
    }
}
