<?php

namespace App\Repository;

use App\Entity\Candidate;
use App\Entity\Examination;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Examination>
 */
class ExaminationRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Examination::class);
    }

    /** @return Examination[] */
    public function findAllByHrSpecialistId(int $userId): ?Examination
    {
        return $this->createQueryBuilder('e')
            ->andWhere('e.hrSpecialist = :uid')
            ->setParameter('uid', $userId)
            ->orderBy('e.date', 'DESC')
            ->getQuery()
            ->getResult();
    }

    /** @return Examination[] */
    public function findAllByPolygraphistId(int $userId): ?Examination
    {
        return $this->createQueryBuilder('e')
            ->andWhere('e.polygraphist = :uid')
            ->setParameter('uid', $userId)
            ->orderBy('e.date', 'DESC')
            ->getQuery()
            ->getResult();
    }

    public function findAllExaminations(): array
    {
        return $this->findAll();
    }

    public function findCandidatesForHr(int $hrId): array
    {
        $qb = $this->createQueryBuilder('e')
            ->innerJoin('e.candidate', 'c')
            ->leftJoin('e.timeSlot', 'ts')
            ->andWhere('IDENTITY(e.hrSpecialist) = :hrId')
            ->andWhere('e.examinationDate = (
            SELECT MAX(e2.examinationDate)
            FROM App\Entity\Examination e2
            WHERE e2.candidate = e.candidate
              AND IDENTITY(e2.hrSpecialist) = :hrId
        )')
            ->setParameter('hrId', $hrId)
            ->select(
                'c.id            AS id,
             c.fio1          AS fio1,
             c.fio2          AS fio2,
             c.fio3          AS fio3,
             c.birthDate    AS birthdate,
             c.phone         AS phone,
             c.email         AS email,
             ts.title        AS time_slot_title,
             e.examinationDate AS examination_date,
             e.id            AS examination_id,
             e.status        AS status'
            )
            ->orderBy('c.id', 'ASC');

        $rows = $qb->getQuery()->getArrayResult();

        return array_map(function (array $r): array {
            $fullName = trim(($r['fio1'] ?? '') . ' ' . ($r['fio2'] ?? '') . ' ' . ($r['fio3'] ?? ''));
            return [
                'examinationId' => (int)$r['examination_id'],
                'id' => (int)$r['id'],
                'fullName' => $fullName,
                'date' => $r['examination_date']->format('d.m.Y'),
                'slotDuration' => $r['time_slot_title'] ?? null,
                'birthDate' => $r['birthdate'] ?? null,
                'phone' => $r['phone'] ?? null,
                'email' => $r['email'] ?? null,
                'status' => $r['status'],
            ];
        }, $rows);

    }

    public function findCandidatesForPoly(int $polyId): array
    {
        $qb = $this->createQueryBuilder('e')
            ->innerJoin('e.candidate', 'c')
            ->leftJoin('e.timeSlot', 'ts')
            ->andWhere('IDENTITY(e.polygraphist) = :polyId')
            ->andWhere('e.examinationDate = (
                SELECT MAX(e2.examinationDate)
                FROM App\Entity\Examination e2
                WHERE e2.candidate = e.candidate
                  AND IDENTITY(e2.polygraphist) = :polyId
            )')
            ->setParameter('polyId', $polyId)
            ->select(
                'c.id    AS id,
             c.fio1          AS fio1,
             c.fio2          AS fio2,
             c.fio3          AS fio3,
             c.birthDate    AS birthdate,
             c.phone         AS phone,
             c.email         AS email,
             ts.title        AS time_slot_title,
             e.examinationDate AS examination_date,
             e.id            AS examination_id,
             e.status        AS status'
            )
            ->orderBy('c.id', 'ASC');

        $rows = $qb->getQuery()->getArrayResult();

        return array_map(function (array $r): array {
            $fullName = trim(($r['fio1'] ?? '') . ' ' . ($r['fio2'] ?? '') . ' ' . ($r['fio3'] ?? ''));
            return [
                'id' => (int)$r['id'],
                'fullName' => $fullName,
                'date' => $r['examination_date']->format('d.m.Y'),
                'slotDuration' => $r['time_slot_title'] ?? null,
                'birthDate' => $r['birthdate'] ?? null,
                'phone' => $r['phone'] ?? null,
                'email' => $r['email'] ?? null,
                'status' => $r['status'],
            ];
        }, $rows);

    }

    public function findCandidatesAll(): array
    {
        $qb = $this->createQueryBuilder('e')
            ->innerJoin('e.candidate', 'c')
            ->leftJoin('e.timeSlot', 'ts')
            ->leftJoin('e.hrSpecialist', 'h')   // HR
            ->leftJoin('e.polygraphist', 'p')   // Полиграфолог
            ->andWhere('e.examinationDate = (
            SELECT MAX(e2.examinationDate)
            FROM App\Entity\Examination e2
            WHERE e2.candidate = e.candidate
        )')
            ->select("
            c.id              AS id,
            c.fio1            AS fio1,
            c.fio2            AS fio2,
            c.fio3            AS fio3,
            c.birthDate       AS birthdate,
            c.phone           AS phone,
            c.email           AS email,
            ts.title          AS time_slot_title,
            e.id              AS examination_id,
            e.examinationDate AS examination_date,
            e.status          AS status,
            h.id              AS hr_id,
            h.fullName        AS hr_fullName,          
            p.id              AS poly_id,
            p.fullName        AS poly_fullName         
        ")
            ->orderBy('c.id', 'ASC');

        $rows = $qb->getQuery()->getArrayResult();

        return array_map(function (array $r): array {
            $fullName = trim(($r['fio1'] ?? '') . ' ' . ($r['fio2'] ?? '') . ' ' . ($r['fio3'] ?? ''));

            return [
                'examinationId' => (int)$r['examination_id'],
                'id' => (int)$r['id'],
                'fullName' => $fullName,
                'date' => $r['examination_date']->format('d.m.Y'),
                'slotDuration' => $r['time_slot_title'] ?: null,
                'birthDate' => $r['birthdate'] ?: null,
                'phone' => $r['phone'] ?: null,
                'email' => $r['email'] ?: null,
                'status' => $r['status'],
                'hrFullName' => $r['hr_fullName'],
                'polygraphistFullName' => $r['poly_fullName'],
            ];
        }, $rows);
    }


    public function getWeekAvailability($hrSpecialistId, $idDepartment)
    {
        $conn = $this->getEntityManager()->getConnection();

        $maxRecords = $conn->fetchOne(
            'SELECT records_count FROM available_records WHERE id_user = :user LIMIT 1',
            ['user' => $hrSpecialistId]
        );

        if ($maxRecords === false || $maxRecords === null) {
            $maxRecords = $conn->fetchOne(
                'SELECT records_count FROM available_records WHERE id_department = :dept LIMIT 1',
                ['dept' => $idDepartment]
            );
        }

        if (!$maxRecords) {
            return [];
        }

        $interviews = $conn->fetchFirstColumn(
            'SELECT examination_date 
            FROM examinations 
            WHERE hr_specialist_id = :hrId
            AND examination_date >= CURRENT_DATE',
            ['hrId' => $hrSpecialistId]
        );
        $weeklyCounts = [];
        foreach ($interviews as $date) {
            $ts = strtotime($date);
            $weekNumber = (int)date('W', $ts);
            $year = (int)date('Y', $ts);

            if (!isset($weeklyCounts[$year])) {
                $weeklyCounts[$year] = [];
            }
            if (!isset($weeklyCounts[$year][$weekNumber])) {
                $weeklyCounts[$year][$weekNumber] = 0;
            }
            $weeklyCounts[$year][$weekNumber]++;
        }

        $availability = [];
        $currentDate = new \DateTime();
        $endDate = new \DateTime('+1 year');

        while ($currentDate <= $endDate) {
            $weekNumber = (int)$currentDate->format('W');
            $year = (int)$currentDate->format('Y');

            if (!isset($availability[$year])) {
                $availability[$year] = [];
            }

            $currentCount = $weeklyCounts[$year][$weekNumber] ?? 0;
            $availability[$year][$weekNumber] = ($currentCount < $maxRecords);

            $currentDate->modify('+1 week');
        }

        return $availability;
    }
    // TODO: реализовать метод вывода свободных дней для HR
    public function getDayAvailability(
        int                 $hrSpecialistId,
        ?int                $departmentId,
        ?\DateTimeInterface $from = null,
        ?\DateTimeInterface $to = null
    ): array
    {

    }
}

