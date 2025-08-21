<?php

namespace App\Repository;

use App\Entity\RecomendationType;
use App\Entity\RecommendationType;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<RecomendationType>
 */
class RecomendationTypeRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, RecommendationType::class);
    }

    /**
     * Найти по значению ENUM
     */
    public function findOneByValue(string $value): ?RecommendationType
    {
        return $this->findOneBy(['recommendationValue' => $value]);
    }

    /**
     * Получить все значения ENUM (из таблицы)
     */
    public function getAllValues(): array
    {
        return array_map(
            fn(RecommendationType $rt) => $rt->getRecommendationValue(),
            $this->findAll()
        );
    }




}
