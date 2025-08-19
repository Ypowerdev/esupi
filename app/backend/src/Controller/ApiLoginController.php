<?php

namespace App\Controller;

use App\Entity\User;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class ApiLoginController extends AbstractController
{
    #[Route('/api/login', name: 'api_login', methods: ['POST'])]
    public function index(#[CurrentUser] ?User $user): Response
    {
        if (null === $user) {
            return $this->json([
                'status' => 'error',
                'message' => 'Неверное имя пользователя или пароль',
            ], Response::HTTP_UNAUTHORIZED);
        }

        $redirectTo = $this->resolveLanding($user);

        return new JsonResponse([
            'status' => 'success',
            'data' => [
                'id' => $user->getId(),
                'username' => $user->getUsername(),
                'email' => $user->getEmail(),
                'roles' => $user->getRoles(),
            ],
            'redirectTo' => $redirectTo,
        ]);
    }

    private function resolveLanding(User $user): string
    {
        $map = [
            'ROLE_ADMIN'           => '/admin/dashboard',
            'ROLE_HR'              => '/hr',
            'ROLE_POLYGRAPHOLOGIST'=> '/polygraph',
            'ROLE_CURATOR'         => '/curator',
            'ROLE_SECURITY'        => '/security',
        ];

        $userRoles = $user->getRoles();

        foreach ($map as $role => $path) {
            if (in_array($role, $userRoles, true)) {
                return $path;
            }
        }

        return '/';
    }

    #[Route('/api/logout', name: 'api_logout', methods: ['GET'])]
    #[IsGranted('IS_AUTHENTICATED_FULLY')]
    public function logout(Security $security): Response
    {
        $response = $security->logout(false);

        return $response ?? new JsonResponse(['message' => 'Logged out']);
    }

}