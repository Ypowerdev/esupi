<?php

namespace App\Security;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Security\Core\Authentication\Token\TokenInterface;
use Symfony\Component\Security\Http\Authentication\AuthenticationSuccessHandlerInterface;
use Symfony\Component\HttpFoundation\Request;

class LoginSuccessHandler implements AuthenticationSuccessHandlerInterface
{
    public function onAuthenticationSuccess(Request $request, TokenInterface $token): JsonResponse
    {
        $user = $token->getUser();

        $roles = $user->getRoles();

        $redirectTo = match (true) {
            in_array('ROLE_ADMIN', $roles) => '/admin/main',
            in_array('ROLE_CURATOR', $roles) => '/curator/main',
            in_array('ROLE_HR', $roles) => '/hr/home',
            in_array('ROLE_POLYGRAPHOLOGIST', $roles) => '/polygraphologist/main',
            default => '/',
        };

        return new JsonResponse([
            'status' => 'success',
            'data' => [
                'id' => $user->getId(),
                'username' => $user->getUsername(),
                'email' => $user->getEmail(),
                'roles' => $user->getRoles(),
            ],
        ]);
    }
}