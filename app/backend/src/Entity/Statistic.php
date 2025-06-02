<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;
use App\Enum\StatisticEntityType;

#[ORM\Entity]
#[ORM\Table(name: 'statistics')]
class Statistic
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: 'integer')]
    private ?int $id = null;

    #[ORM\Column(type: 'string', enumType: StatisticEntityType::class)]
    private StatisticEntityType $entityType;

    #[ORM\Column(type: 'integer')]
    private int $entityId;

    #[ORM\Column(type: 'date')]
    private \DateTimeInterface $period;

    #[ORM\Column(type: 'text')]
    private string $statKey;

    #[ORM\Column(type: 'decimal', precision: 20, scale: 6)]
    private string $statValue;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getEntityType(): StatisticEntityType
    {
        return $this->entityType;
    }

    public function setEntityType(StatisticEntityType $entityType): static
    {
        $this->entityType = $entityType;
        return $this;
    }

    public function getEntityId(): int
    {
        return $this->entityId;
    }

    public function setEntityId(int $entityId): static
    {
        $this->entityId = $entityId;
        return $this;
    }

    public function getPeriod(): \DateTimeInterface
    {
        return $this->period;
    }

    public function setPeriod(\DateTimeInterface $period): static
    {
        $this->period = $period;
        return $this;
    }

    public function getStatKey(): string
    {
        return $this->statKey;
    }

    public function setStatKey(string $statKey): static
    {
        $this->statKey = $statKey;
        return $this;
    }

    public function getStatValue(): string
    {
        return $this->statValue;
    }

    public function setStatValue(string $statValue): static
    {
        $this->statValue = $statValue;
        return $this;
    }
}
