<?php

namespace App\Entity;

use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'time_slots')]
class TimeSlot
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: Types::INTEGER)]
    private ?int $id = null;

    #[ORM\Column(type: Types::STRING, length: 255, nullable: false)]
    private string $title;

    #[ORM\Column(name: 'default_on', type: Types::BOOLEAN, options: ['default' => true])]
    private bool $defaultOn = true;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getTitle(): string
    {
        return $this->title;
    }

    public function setTitle(string $title): static
    {
        $this->title = $title;
        return $this;
    }


    public function isDefaultOn(): bool
    {
        return $this->defaultOn;
    }

    public function setDefaultOn(bool $defaultOn): static
    {
        $this->defaultOn = $defaultOn;
        return $this;
    }
}
