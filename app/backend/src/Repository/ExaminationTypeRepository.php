<?php

namespace App\Repository;

use App\Entity\Candidate;
use App\Entity\ExaminationType;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ExaminationType>
 */
class ExaminationTypeRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ExaminationType::class);
    }

    /**
     * Найти по значению ENUM
     */
    public function findOneByValue(string $value): ?ExaminationType
    {
        return $this->findOneBy(['typeValue' => $value]);
    }

    /**
     * Получить все значения ENUM (из таблицы)
     */
    public function getAllValues(): array
    {
        return array_map(
            fn(ExaminationType $rt) => $rt->getTypeValue(),
            $this->findAll()
        );
    }
}
