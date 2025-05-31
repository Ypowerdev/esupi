<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'available_slots')]
class AvailableSlot
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: 'integer')]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: CalendarDay::class)]
    #[ORM\JoinColumn(name: 'calendar_day_id', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    private ?CalendarDay $calendarDay = null;

    #[ORM\ManyToOne(targetEntity: TimeSlot::class)]
    #[ORM\JoinColumn(name: 'time_slot_id', referencedColumnName: 'id', nullable: false)]
    private ?TimeSlot $timeSlot = null;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(name: 'polygraphologist_id', referencedColumnName: 'id', nullable: true)]
    private ?User $polygraphologist = null;

    #[ORM\Column(type: 'boolean', options: ['default' => true])]
    private bool $isOpen = true;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getCalendarDay(): ?CalendarDay
    {
        return $this->calendarDay;
    }

    public function setCalendarDay(?CalendarDay $calendarDay): static
    {
        $this->calendarDay = $calendarDay;
        return $this;
    }

    public function getTimeSlot(): ?TimeSlot
    {
        return $this->timeSlot;
    }

    public function setTimeSlot(?TimeSlot $timeSlot): static
    {
        $this->timeSlot = $timeSlot;
        return $this;
    }

    public function getPolygraphologist(): ?User
    {
        return $this->polygraphologist;
    }

    public function setPolygraphologist(?User $polygraphologist): static
    {
        $this->polygraphologist = $polygraphologist;
        return $this;
    }

    public function isOpen(): bool
    {
        return $this->isOpen;
    }

    public function setIsOpen(bool $isOpen): static
    {
        $this->isOpen = $isOpen;
        return $this;
    }
}
