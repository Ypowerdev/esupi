<?php

namespace App\Repository;

use App\Entity\CalendarSetting;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\DBAL\Exception;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<CalendarSetting>
 */
class CalendarSettingRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, CalendarSetting::class);
    }

    /**
     * @throws Exception
     */
    public function findHrAvailableSlots(int $userId): array
    {
        $em = $this->getEntityManager();
        $conn = $em->getConnection();

        $sql = <<<SQL
            SELECT cs.date, cs.time_slot AS time_slot_id, ts.title AS time_title
            FROM calendar_settings cs
            JOIN time_slots ts ON ts.id = cs.time_slot
            WHERE cs.is_available = TRUE
              AND (ts.title <> '16:00' OR cs.opened_for = :user_id)
            ORDER BY cs.date ASC, ts.title ASC
        SQL;

        $conn = $this->getEntityManager()->getConnection();
        return $conn->fetchAllAssociative($sql, ['user_id' => $userId]);

    }




}
