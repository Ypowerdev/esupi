<?php

namespace App\Repository;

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

}
