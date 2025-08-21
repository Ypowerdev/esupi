<?php

namespace App\Controller;

use App\Dto\CreateExaminationDto;
use App\Service\ExaminationCreator;
use App\Validator\Constraints\ExaminationContext;
use App\Entity\Examination;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\EntityNotFoundException;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Validator\ValidatorInterface;

final class ExaminationController extends AbstractController
{
    #[Route('/api/examinations', name: 'create_examination', methods: ['POST'])]
    #[IsGranted('ROLE_HR')]
    public function create(
        Request $request,
        ValidatorInterface $validator,
        EntityManagerInterface $em,
        ExaminationCreator $creator
    ): JsonResponse {
        try {
            $data = json_decode($request->getContent(), true, 512, JSON_THROW_ON_ERROR);
        } catch (\Throwable) {
            return $this->json(['error' => 'Некорректный JSON.'], 400);
        }

        $norm = static fn ($v) => isset($v) ? (trim((string)$v) !== '' ? (string)$v : null) : null;

        $dto = new CreateExaminationDto();
        $dto->candidateId       = (int)($data['candidateId'] ?? 0);
        $dto->examinationDate   = (string)($data['examinationDate'] ?? '');
        $dto->timeSlotId        = (int)($data['timeSlotId'] ?? 0);
        $dto->examinationTypeId = (int)($data['examinationTypeId'] ?? 0);

        $dto->department   = \array_key_exists('department', $data)   ? (int)$data['department']   : null;
        $dto->toDepartment = \array_key_exists('toDepartment', $data) ? (int)$data['toDepartment'] : null;

        $dto->unit        = $norm($data['unit']        ?? null);
        $dto->position    = $norm($data['position']    ?? null);
        $dto->toUnit      = $norm($data['toUnit']      ?? null);
        $dto->toPosition  = $norm($data['toPosition']  ?? null);
        $dto->hrComment   = $norm($data['hrComment']   ?? null);

        $errors = $validator->validate($dto);
        if (count($errors) > 0) {
            $out = [];
            foreach ($errors as $e) {
                $out[] = ['field' => $e->getPropertyPath(), 'error' => $e->getMessage()];
            }
            return $this->json(['errors' => $out], 422);
        }

        $ex = new Examination();

        $exType = $em->getReference(\App\Entity\ExaminationType::class, $dto->examinationTypeId);
        $ex->setExaminationType($exType);

        // planned/input поля
        $ex->setPosition($dto->position);
        $ex->setUnit($dto->unit);
        if ($dto->department !== null) {
            $ex->setDepartment($em->getReference(\App\Entity\Department::class, $dto->department));
        } else {
            $ex->setDepartment(null);
        }

        // transition поля
        if ($dto->toDepartment !== null) {
            $ex->setToDepartment($em->getReference(\App\Entity\Department::class, $dto->toDepartment));
        } else {
            $ex->setToDepartment(null);
        }
        $ex->setToUnit($dto->toUnit);
        $ex->setToPosition($dto->toPosition);

        try {
            $domainErrors = $validator->validate($ex, new ExaminationContext());
        } catch (EntityNotFoundException $e) {
            return $this->json([
                'errors' => [['field' => 'examinationTypeId', 'error' => 'Тип исследования не найден.']]
            ], 422);
        }

        if (count($domainErrors) > 0) {
            $out = [];
            foreach ($domainErrors as $e) {
                $out[] = ['field' => $e->getPropertyPath(), 'error' => $e->getMessage()];
            }
            return $this->json(['errors' => $out], 422);
        }

        $user = $this->getUser();
        if (!\is_object($user) || !\method_exists($user, 'getId')) {
            return $this->json(['error' => 'Не удалось определить пользователя.'], 401);
        }
        $hrId = (int)$user->getId();

        try {
            $newId = $creator->createByHr($hrId, $dto);
            return $this->json(['id' => $newId, 'status' => 'created'], 201);
        } catch (\RuntimeException $e) {
            return $this->json(['error' => $e->getMessage()], 400);
        } catch (\Throwable) {
            return $this->json(['error' => 'Внутренняя ошибка.'], 500);
        }
    }
}

