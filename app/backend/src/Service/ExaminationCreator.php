<?php

namespace App\Service;


use App\Dto\CreateExaminationDto;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Exception;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\DBAL\ParameterType;


final class ExaminationCreator
{
    public function __construct(private readonly Connection $db) {}

    public function createByHr(int $hrId, CreateExaminationDto $dto): int
    {
        return $this->db->transactional(function (Connection $conn) use ($hrId, $dto): int {

            // HR: роль и активность
            $hrRow = $conn->fetchAssociative(
                "SELECT u.is_active, u.department, r.name AS role_name
                   FROM users u
                   JOIN roles r ON r.id = u.role
                  WHERE u.id = ?",
                [$hrId],
                [ParameterType::INTEGER]
            );

            if (!$hrRow || $hrRow['role_name'] !== 'ROLE_HR' || (int)$hrRow['is_active'] !== 1) {
                throw new \RuntimeException('Недостаточно прав или аккаунт HR неактивен.');
            }
            $hrDepartmentId = (int)$hrRow['department'];

            $candidateExists = (bool)$conn->fetchOne(
                "SELECT 1 FROM candidates WHERE id = ?",
                [$dto->candidateId],
                [ParameterType::INTEGER]
            );
            if (!$candidateExists) {
                throw new \RuntimeException('Кандидат не найден.');
            }

            // Слот существует + календарные правила
            $slotTitle = $conn->fetchOne(
                "SELECT title FROM time_slots WHERE id = ?",
                [$dto->timeSlotId],
                [ParameterType::INTEGER]
            );
            if ($slotTitle === false) {
                throw new \RuntimeException('Временной слот не найден.');
            }

            // запрет на дату+слот
            $hasClosed = (bool)$conn->fetchOne(
                "SELECT 1 FROM calendar_settings
                  WHERE date = ? AND time_slot = ? AND is_available = FALSE",
                [$dto->examinationDate, $dto->timeSlotId],
                [ParameterType::STRING, ParameterType::INTEGER]
            );
            if ($hasClosed) {
                throw new \RuntimeException('Слот недоступен по настройкам календаря.');
            }

            // правило для 16:00: должна быть разрешающая запись, и если opened_for задан — совпасть с HR
            if ($slotTitle === '16:00') {
                $opened = (bool)$conn->fetchOne(
                    "SELECT 1 FROM calendar_settings
                      WHERE date = ?
                        AND time_slot = ?
                        AND is_available = TRUE
                        AND (opened_for IS NULL OR opened_for = ?)",
                    [$dto->examinationDate, $dto->timeSlotId, $hrId],
                    [ParameterType::STRING, ParameterType::INTEGER, ParameterType::INTEGER]
                );
                if (!$opened) {
                    throw new \RuntimeException('Слот 16:00 не открыт для данного HR.');
                }
            }

            // Нет ли уже записи у кандидата на эту дату+слот?
            $dup = (bool)$conn->fetchOne(
                "SELECT 1 FROM examinations
                  WHERE candidate = ? AND examination_date = ? AND time_slot = ?
                  LIMIT 1",
                [$dto->candidateId, $dto->examinationDate, $dto->timeSlotId],
                [ParameterType::INTEGER, ParameterType::STRING, ParameterType::INTEGER]
            );
            if ($dup) {
                throw new \RuntimeException('Для кандидата уже есть запись на эту дату и слот.');
            }

            // Списание квоты
            $personalHit = $conn->fetchOne(
                "UPDATE available_records
                    SET records_count = records_count - 1
                  WHERE id_user = ? AND records_count > 0
                  RETURNING id",
                [$hrId],
                [ParameterType::INTEGER]
            );

            if ($personalHit === false) {
                $deptHit = $conn->fetchOne(
                    "UPDATE available_records
                        SET records_count = records_count - 1
                      WHERE id_department = ? AND records_count > 0
                      RETURNING id",
                    [$hrDepartmentId],
                    [ParameterType::INTEGER]
                );
                if ($deptHit === false) {
                    throw new \RuntimeException('Квота исчерпана: ни личной, ни по отделу.');
                }
            }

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
                        $dto->candidateId,
                        $dto->examinationDate,
                        $dto->timeSlotId,
                        $dto->examinationTypeId,
                        $hrId,
                        $dto->department,
                        $dto->unit,
                        $dto->position,
                        $dto->toDepartment,
                        $dto->toUnit,
                        $dto->toPosition,
                        $dto->hrComment,
                        $hrId,
                    ],
                    [
                        ParameterType::INTEGER,
                        ParameterType::STRING,
                        ParameterType::INTEGER,
                        ParameterType::INTEGER,
                        ParameterType::INTEGER,
                        ParameterType::INTEGER,
                        ParameterType::STRING,
                        ParameterType::STRING,
                        ParameterType::INTEGER,
                        ParameterType::STRING,
                        ParameterType::STRING,
                        ParameterType::STRING,
                        ParameterType::INTEGER,
                    ]
                );
            } catch (UniqueConstraintViolationException $e) {
                throw new \RuntimeException('Нарушение уникальности (возможно дубликат кандидата или занятый слот полиграфолога).', 0, $e);
            } catch (Exception $e) {
                throw new \RuntimeException($e->getMessage(), 0, $e);
            }

            if ($newId === false || $newId === null) {
                throw new \RuntimeException('Не удалось создать исследование.');
            }

            return (int)$newId;
        });
    }

}