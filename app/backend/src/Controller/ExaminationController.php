<?php

namespace App\Controller;

use App\Entity\Candidate;
use App\Entity\User;
use App\Repository\ExaminationTypeRepository;
use App\Repository\UserRepository;
use App\Service\ExaminationCreator;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Exception\ORMException;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Validator\Validator\ValidatorInterface;

final class ExaminationController extends AbstractController
{
    /**
     * Функционал создания записи на исследование
     * POST: /api/examinations/create
     * @param User|null $user
     * @param Request $request
     * @param ValidatorInterface $validator
     * @param EntityManagerInterface $em
     * @param ExaminationCreator $creator
     * @return JsonResponse
     * @throws ORMException
     */
    #[Route('/api/examinations/create', name: 'app_create_examination', methods: ['POST'])]
    public function createExamination(
        #[CurrentUser] ?User $user,
        Request $request,
        ValidatorInterface $validator,
        EntityManagerInterface $em,
        ExaminationCreator $creator
    ): JsonResponse {

        if (!$user){
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        try {
            $data = json_decode($request->getContent(), true, 512, JSON_THROW_ON_ERROR);
        } catch (\Throwable) {
            return $this->json(['error' => 'Некорректный JSON.'], 400);
        }

        $norm = static fn ($v) => isset($v) ? (trim((string)$v) !== '' ? (string)$v : null) : null;

        $user = $this->getUser();
        if (!\is_object($user) || !\method_exists($user, 'getId')) {
            return $this->json(['error' => 'Не удалось определить пользователя.'], 401);
        }

        $fullName = $norm($data['fullName'] ?? null);
        if ($fullName === null) {
            return $this->json(['errors' => [['field' => 'fullName', 'error' => 'Поле fullName обязательно.']]], 422);
        }

        $fioParts = preg_split('/\s+/u', trim($fullName)) ?: [];
        $fio1 = $fioParts[0] ?? null;                  // Фамилия
        $fio2 = $fioParts[1] ?? null;                  // Имя
        $fio3 = $fioParts[2] ?? null;                  // Отчество (опц.)

        if ($fio1 === null || $fio2 === null) {
            return $this->json(['errors' => [['field' => 'fullName', 'error' => 'Укажите минимум фамилию и имя.']]], 422);
        }

        $email = $norm($data['email'] ?? null);
        if ($email !== null) {
            $emailViolations = $validator->validate($email, [
                new \Symfony\Component\Validator\Constraints\Email(message: 'Некорректный email.'),
            ]);
            if (count($emailViolations) > 0) {
                return $this->json(['errors' => [['field' => 'email', 'error' => $emailViolations[0]->getMessage()]]], 422);
            }
        }
        $birthDate = $norm($data['birthDate'] ?? null);

        $phone = $norm($data['phone'] ?? null);
        if ($phone !== null) {
            $phoneViolations = $validator->validate($phone, [
                new \Symfony\Component\Validator\Constraints\Regex([
                    'pattern' => '/^\+?[0-9\-\s\(\)]+$/u',
                    'message' => 'Неверный формат телефона.',
                ]),
                new \Symfony\Component\Validator\Constraints\Length(['min' => 7, 'max' => 20,
                    'minMessage' => 'Телефон слишком короткий.',
                    'maxMessage' => 'Телефон слишком длинный.',
                ]),
            ]);
            if (count($phoneViolations) > 0) {
                return $this->json(['errors' => [['field' => 'phone', 'error' => $phoneViolations[0]->getMessage()]]], 422);
            }
        }

        $resumeUrl = $norm($data['resumeUrl'] ?? null);

        // Сохранение кандидата
        try {
            $candidate = (new Candidate())
                ->setFirstName($fio1)
                ->setSecondName($fio2)
                ->setMiddleName($fio3 ?? '')
                ->setBirthDate($birthDate)
                ->setEmail($email)
                ->setPhoneNumber($phone)
                ->setResumeUrl($resumeUrl)
                ->setCreatedBy($user)
                ->setCreatedAt(new \DateTimeImmutable())
                ->setUpdatedAt(new \DateTimeImmutable());

            $em->persist($candidate);
            $em->flush();
        } catch (\Doctrine\DBAL\Exception\UniqueConstraintViolationException $e) {
            return $this->json([
                'error'   => 'Нарушение уникальности.',
            ], 409);

        } catch (\Doctrine\DBAL\Exception\ForeignKeyConstraintViolationException $e) {
            return $this->json([
                'error'   => 'Ошибка внешнего ключа (FK).',
            ], 422);

        } catch (\Doctrine\DBAL\Exception\NotNullConstraintViolationException $e) {
            return $this->json([
                'error'   => 'Нарушение NOT NULL ограничения.',
            ], 422);

        } catch (\Doctrine\DBAL\Exception\DriverException $e) {
            return $this->json([
                'error'   => 'Ошибка базы данных (DriverException).',
            ], 500);

        } catch (\Doctrine\ORM\ORMInvalidArgumentException $e) {
            return $this->json([
                'error'   => 'Неверные аргументы ORM.',
            ], 400);

        } catch (\Throwable $e) {
            return $this->json([
                'error'   => 'Не удалось сохранить кандидата.',
            ], 500);
        }

        $examinationDate = (string)($data['examinationDate'] ?? '');
        $timeSlotId      = (int)($data['timeSlotId'] ?? 0);
        $typeId          = (int)($data['examinationTypeId'] ?? 0);

        if ($examinationDate === '') {
            return $this->json(['errors' => [['field' => 'examinationDate', 'error' => 'Дата обязательна.']]], 422);
        }
        $dt = \DateTime::createFromFormat('Y-m-d', $examinationDate);
        $dtErrors = \DateTime::getLastErrors();
        if (!$dt || ($dtErrors['warning_count'] ?? 0) > 0 || ($dtErrors['error_count'] ?? 0) > 0) {
            return $this->json(['errors' => [['field' => 'examinationDate', 'error' => 'Неверный формат даты, ожидается Y-m-d.']]], 422);
        }
        if ($timeSlotId <= 0) {
            return $this->json(['errors' => [['field' => 'timeSlotId', 'error' => 'Некорректный идентификатор слота.']]], 422);
        }
        if ($typeId <= 0) {
            return $this->json(['errors' => [['field' => 'examinationTypeId', 'error' => 'Некорректный тип исследования.']]], 422);
        }

        if (isset($data['subDepartment']) || isset($data['departmentId'])) {
            if (isset($data['subDepartment']) && $data['subDepartment'] !== '') {
                $departmentId = (int)$data['subDepartment'];
            } else {
                $departmentId = (int)$data['departmentId'];
            }
        }

        $toDepartmentId = !empty($data['toDepartment']) ? (int)$data['toDepartment'] : (int)$data['departmentId'];

        $unit        = $norm($data['unit']       ?? null);
        $position    = $norm($data['position']   ?? null);
        $toUnit      = $norm($data['toUnit']     ?? null);
        $toPosition  = $norm($data['toPosition'] ?? null);
        $comment   = $norm($data['comment']  ?? null);

        $ex = new \App\Entity\Examination();

        $exType = $em->getRepository(\App\Entity\ExaminationType::class)->find($typeId);
        if (!$exType) {
            return $this->json([
                'errors' => [['field' => 'examinationTypeId', 'error' => 'Тип исследования не найден.']]
            ], 422);
        }
        $ex->setExaminationType($exType);

        // planned/input/inner
        $ex->setPosition($position);
        $ex->setUnit($unit);
        $ex->setDepartment($departmentId !== null ? $em->getReference(\App\Entity\Department::class, $departmentId) : null);

        // transition
        $ex->setToDepartment($toDepartmentId !== null ? $em->getReference(\App\Entity\Department::class, $toDepartmentId) : null);
        $ex->setToUnit($toUnit);
        $ex->setToPosition($toPosition);

        try {
            $domainErrors = $validator->validate($ex, new \App\Validator\Constraints\ExaminationContext());
        } catch (\Throwable) {
            return $this->json(['error' => 'Ошибка валидации типа исследования.'], 422);
        }

        if (count($domainErrors) > 0) {
            $out = [];
            foreach ($domainErrors as $e) {
                $out[] = ['field' => $e->getPropertyPath(), 'error' => $e->getMessage()];
            }
            return $this->json(['errors' => $out], 422);
        }


        try {
            $newId = $creator->createByHr(
                (int)$user->getId(),
                (int)$candidate->getId(),
                $examinationDate,
                $timeSlotId,
                $typeId,
                $departmentId,
                $unit,
                $position,
                $toDepartmentId,
                $toUnit,
                $toPosition,
                $comment
            );
            return $this->json(['id' => $newId, 'status' => 'created'], 201);
        } catch (\RuntimeException $e) {
            return $this->json(['error' => $e->getMessage()], 400);
        } catch (\Throwable) {
            return $this->json(['error' => 'Внутренняя ошибка.'], 500);
        }
    }

    #[Route('/api/examination/types', name: 'app_examination_types', methods: ['GET'])]
    public function getExaminationTypes(
        ExaminationTypeRepository $repo
    ): JsonResponse {

        $examinationTypes = $repo->findAll();

        return $this->json(['status' => 'success', 'data' => $examinationTypes]);
    }

}

