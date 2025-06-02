<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'time_slots')]
class TimeSlot
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: 'integer')]
    private ?int $id = null;

    #[ORM\Column(type: 'text')]
    private string $label;

    #[ORM\Column(name: 'start_time', type: 'time')]
    private \DateTimeInterface $startTime;

    #[ORM\Column(name: 'end_time', type: 'time')]
    private \DateTimeInterface $endTime;

    #[ORM\Column(name: 'default_open', type: 'boolean', options: ['default' => true])]
    private bool $defaultOpen = true;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getLabel(): string
    {
        return $this->label;
    }

    public function setLabel(string $label): static
    {
        $this->label = $label;
        return $this;
    }

    public function getStartTime(): \DateTimeInterface
    {
        return $this->startTime;
    }

    public function setStartTime(\DateTimeInterface $startTime): static
    {
        $this->startTime = $startTime;
        return $this;
    }

    public function getEndTime(): \DateTimeInterface
    {
        return $this->endTime;
    }

    public function setEndTime(\DateTimeInterface $endTime): static
    {
        $this->endTime = $endTime;
        return $this;
    }

    public function isDefaultOpen(): bool
    {
        return $this->defaultOpen;
    }

    public function setDefaultOpen(bool $defaultOpen): static
    {
        $this->defaultOpen = $defaultOpen;
        return $this;
    }
}
