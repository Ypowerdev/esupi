<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'calendar_days')]
class CalendarDay
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: 'integer')]
    private ?int $id = null;

    #[ORM\Column(type: 'date', unique: true)]
    private \DateTimeInterface $date;

    #[ORM\Column(name: 'is_working_day', type: 'boolean', options: ['default' => true])]
    private bool $isWorkingDay = true;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getDate(): \DateTimeInterface
    {
        return $this->date;
    }

    public function setDate(\DateTimeInterface $date): static
    {
        $this->date = $date;
        return $this;
    }

    public function isWorkingDay(): bool
    {
        return $this->isWorkingDay;
    }

    public function setIsWorkingDay(bool $isWorkingDay): static
    {
        $this->isWorkingDay = $isWorkingDay;
        return $this;
    }
}
