<?php

namespace App\Controller;

use App\Entity\Role;
use App\Entity\User;
use App\Repository\DepartmentRepository;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class AdminUserController extends AbstractController
{
    #[Route('api/admin/user', name: 'api_admin_user_create', methods: ['POST'])]
    #[IsGranted('ROLE_ADMIN')]
    public function createUser(
        Request $request,
        UserPasswordHasherInterface $passwordHasher,
        #[CurrentUser] ?User $currentUser,
        EntityManagerInterface $em,
        DepartmentRepository $depRep,
    ): JsonResponse {

        if (!$currentUser) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $data = json_decode($request->getContent(), true);

        $existingUser = $em->getRepository(User::class)->findOneBy(['email' => $data['email']]);

        if ($existingUser) {
            return $this->json(['error' => 'Пользователь с таким email уже существует'], 400);
        }

        $getRole = (int)$data['role'];
        if (!$getRole) {
            return $this->json(['error' => 'Не передан id роли']);
        }

        $role = $em->getRepository(Role::class)->findOneBy(['id' => $getRole]);
        if (!$role) {
            return $this->json(['error' => 'Роль не найдена'], 400);
        }

        $departmentId = (int)$data['department'];
        $department = $depRep->find($departmentId);
        if (!$department) {
            return $this->json(['error' => 'Департамент не найден'], 400);
        }

        $user = new User();
        $user->setUsername((string)$data['username']);
        $user->setEmail((string)$data['email']);
        $user->setFullname((string)$data['fullname']);
        $user->setCreatedAt(new \DateTimeImmutable());
        $user->setDepartment($department);
        $user->setRole($role);
        $hashedPassword = $passwordHasher->hashPassword($user, (string)$data['password']);
        $user->setPassword($hashedPassword);

        try {
            $em->persist($user);
            $em->flush();
        } catch (UniqueConstraintViolationException $e) {
            return $this->json([
                'error' => 'Пользователь с таким email уже существует. Сообщение об ошибке: ' . $e->getMessage()],
                400
            );
        }

        $responseData = ([
            'status' => 'success',
            'data' => [
                'id' => $user->getId(),
                'username' => $user->getUsername(),
                'email' => $user->getEmail(),
                'department' => $department->getName(),
            ],
        ]);

        $response = $this->json($responseData, 201);
        $response->headers->set('Location', sprintf('/api/admin/user/%d', $user->getId()));

        return $response;

    }
}
