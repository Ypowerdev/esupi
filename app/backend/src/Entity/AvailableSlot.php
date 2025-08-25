<?php

namespace App\Entity;

use App\Enum\SlotStatus;
use App\Repository\AvailableSlotRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: AvailableSlotRepository::class)]
#[ORM\Table(name: 'available_slots')]
#[ORM\UniqueConstraint(
    name: 'unique_user_slot',
    columns: ['user_id', 'date', 'time_slot_id']
)]
class AvailableSlot
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: User::class, inversedBy: 'availableSlots')]
    #[ORM\JoinColumn(name: 'user_id', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    private ?User $user = null;

    #[ORM\Column(type: 'date_immutable')]
    private ?\DateTimeImmutable $date = null;

    #[ORM\ManyToOne(targetEntity: TimeSlot::class, inversedBy: 'availableSlots')]
    #[ORM\JoinColumn(name: 'time_slot_id', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    private ?TimeSlot $timeSlot = null;

    #[ORM\Column(type: 'boolean', options: ['default' => true])]
    private bool $available = true;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getUser(): ?User
    {
        return $this->user;
    }

    public function setUser(?User $user): self
    {
        $this->user = $user;

        return $this;
    }

    public function getDate(): ?\DateTimeInterface
    {
        return $this->date;
    }

    public function setDate(\DateTimeImmutable $date): self
    {
        $this->date = $date;
        return $this;
    }

    public function getTimeSlot(): ?TimeSlot
    {
        return $this->timeSlot;
    }

    public function setTimeSlot(?TimeSlot $timeSlot): self
    {
        $this->timeSlot = $timeSlot;

        return $this;
    }

    public function isAvailable(): bool
    {
        return $this->available;
    }

    public function setAvailable(bool $available): self
    {
        $this->available = $available;
        return $this;
    }

    #[ORM\Column(enumType: SlotStatus::class)]
    private ?SlotStatus $status = null;

    public function getStatus(): ?SlotStatus
    {
        return $this->status;
    }

    public function setStatus(?SlotStatus $status): self
    {
        $this->status = $status;
        return $this;
    }

    public function pending(): self
    {
        $this->status = SlotStatus::PENDING;
        return $this;
    }

    public function approve(): self
    {
        $this->status = SlotStatus::APPROVED;
        return $this;
    }

    public function reject(): self
    {
        $this->status = SlotStatus::REJECTED;
        return $this;
    }

    public function isApproved(): bool
    {
        return $this->status === SlotStatus::APPROVED;
    }
}
