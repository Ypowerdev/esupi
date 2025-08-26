<?php

namespace App\Service;


use App\Dto\CreateExaminationDto;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Exception;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\DBAL\ParameterType;


final readonly class ExaminationCreator
{
    public function __construct(private Connection $db) {}

    public function createByHr(
        int $hrId,
        int $candidateId,
        string $examinationDate,
        int $timeSlotId,
        int $examinationTypeId,
        ?int $departmentId,
        ?string $unit,
        ?string $position,
        ?int $toDepartmentId,
        ?string $toUnit,
        ?string $toPosition,
        ?string $comment
    ): int {
        return $this->db->transactional(function (\Doctrine\DBAL\Connection $conn) use (
            $hrId,
            $candidateId,
            $examinationDate,
            $timeSlotId,
            $examinationTypeId,
            $departmentId,
            $unit,
            $position,
            $toDepartmentId,
            $toUnit,
            $toPosition,
            $comment
        ): int {
            $hrRow = $conn->fetchAssociative(
                "SELECT u.is_active, r.name AS role_name
               FROM users u
               JOIN roles r ON r.id = u.role
              WHERE u.id = ?",
                [$hrId],
                [\Doctrine\DBAL\ParameterType::INTEGER]
            );
            if (!$hrRow || $hrRow['role_name'] !== 'ROLE_HR' || (int)$hrRow['is_active'] !== 1) {
                throw new \RuntimeException('Недостаточно прав или аккаунт HR неактивен.');
            }

            // Кандидат существует
            $candidateExists = (bool)$conn->fetchOne(
                "SELECT 1 FROM candidates WHERE id = ?",
                [$candidateId],
                [\Doctrine\DBAL\ParameterType::INTEGER]
            );
            if (!$candidateExists) {
                throw new \RuntimeException('Кандидат не найден.');
            }

            // Слот существует
            $slotTitle = $conn->fetchOne(
                "SELECT title FROM time_slots WHERE id = ?",
                [$timeSlotId],
                [\Doctrine\DBAL\ParameterType::INTEGER]
            );
            if ($slotTitle === false) {
                throw new \RuntimeException('Временной слот не найден.');
            }

            // Слот закрыт настройками календаря?
            $hasClosed = (bool)$conn->fetchOne(
                "SELECT 1 FROM calendar_settings
              WHERE date = ? AND time_slot = ? AND is_available = FALSE",
                [$examinationDate, $timeSlotId],
                [\Doctrine\DBAL\ParameterType::STRING, \Doctrine\DBAL\ParameterType::INTEGER]
            );
            if ($hasClosed) {
                throw new \RuntimeException('Слот недоступен по настройкам календаря.');
            }

            // Правило для 16:00
            if ($slotTitle === '16:00') {
                $opened = (bool)$conn->fetchOne(
                    "SELECT 1 FROM calendar_settings
                  WHERE date = ?
                    AND time_slot = ?
                    AND is_available = TRUE
                    AND (opened_for IS NULL OR opened_for = ?)",
                    [$examinationDate, $timeSlotId, $hrId],
                    [\Doctrine\DBAL\ParameterType::STRING, \Doctrine\DBAL\ParameterType::INTEGER, \Doctrine\DBAL\ParameterType::INTEGER]
                );
                if (!$opened) {
                    throw new \RuntimeException('Слот 16:00 не открыт для данного HR.');
                }
            }

            // Дубликат на ту же дату+слот
            $dup = (bool)$conn->fetchOne(
                "SELECT 1 FROM examinations
              WHERE candidate = ? AND examination_date = ? AND time_slot = ?
              LIMIT 1",
                [$candidateId, $examinationDate, $timeSlotId],
                [\Doctrine\DBAL\ParameterType::INTEGER, \Doctrine\DBAL\ParameterType::STRING, \Doctrine\DBAL\ParameterType::INTEGER]
            );
            if ($dup) {
                throw new \RuntimeException('Для кандидата уже есть запись на эту дату и слот.');
            }

            // При polygraphist = null на стороне psgr отработает триггер по автоматическому выбору полиграфолога
            try {
                $newId = $conn->fetchOne(
                    "INSERT INTO examinations
                    (candidate, examination_date, time_slot, examination_type_id,
                     polygraphist_id, status, hr_specialist_id,
                     department, unit, position,
                     to_department, to_unit, to_position,
                     hr_comment, updated_by)
                 VALUES
                    (?, ?, ?, ?,
                     NULL, 'scheduled', ?,
                     ?, ?, ?,
                     ?, ?, ?,
                     ?, ?)
                 RETURNING id",
                    [
                        $candidateId,
                        $examinationDate,
                        $timeSlotId,
                        $examinationTypeId,
                        $hrId,
                        $departmentId,
                        $unit,
                        $position,
                        $toDepartmentId,
                        $toUnit,
                        $toPosition,
                        $comment,
                        $hrId,
                    ],
                    [
                        \Doctrine\DBAL\ParameterType::INTEGER,
                        \Doctrine\DBAL\ParameterType::STRING,
                        \Doctrine\DBAL\ParameterType::INTEGER,
                        \Doctrine\DBAL\ParameterType::INTEGER,
                        \Doctrine\DBAL\ParameterType::INTEGER,
                        \Doctrine\DBAL\ParameterType::INTEGER,
                        \Doctrine\DBAL\ParameterType::STRING,
                        \Doctrine\DBAL\ParameterType::STRING,
                        \Doctrine\DBAL\ParameterType::INTEGER,
                        \Doctrine\DBAL\ParameterType::STRING,
                        \Doctrine\DBAL\ParameterType::STRING,
                        \Doctrine\DBAL\ParameterType::STRING,
                        \Doctrine\DBAL\ParameterType::INTEGER,
                    ]
                );
            } catch (\Doctrine\DBAL\Exception\UniqueConstraintViolationException $e) {
                throw new \RuntimeException('Нарушение уникальности (возможно дубликат кандидата или занятый слот полиграфолога).', 0, $e);
            } catch (\Throwable $e) {
                throw new \RuntimeException($e->getMessage(), 0, $e);
            }

            if ($newId === false || $newId === null) {
                throw new \RuntimeException('Не удалось создать исследование.');
            }

            return (int)$newId;
        });
    }



}