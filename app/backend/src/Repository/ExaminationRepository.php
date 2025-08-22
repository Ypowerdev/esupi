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
             c.phone         AS phone,
             c.email         AS email,
             ts.title        AS time_slot_title,
             e.examinationDate AS examination_date,
             e.status        AS status'
            )
            ->orderBy('c.id', 'ASC');

        $rows = $qb->getQuery()->getArrayResult();

        return array_map(function (array $r): array {
            $fullName = trim(($r['fio1'] ?? '') . ' ' . ($r['fio2'] ?? '') . ' ' . ($r['fio3'] ?? ''));
            return [
                'id' => (int)$r['id'],
                'fullName' => $fullName,
                'phone' => $r['phone'] ?? null,
                'email' => $r['email'] ?? null,
                'time' => $r['time_slot_title'] ?? null,
                'examination_date' => $r['examination_date']->format('d.m.Y'),
                'status' => $r['status'],
            ];
        }, $rows);

    }

}
