<?php

namespace App\Entity;

use App\Repository\PPriorityRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: PPriorityRepository::class)]
#[ORM\Table(name: 'p_priority')]
class PPriority
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: Types::INTEGER)]
    private ?int $id = null;

    #[ORM\OneToOne(targetEntity: User::class, inversedBy: 'priority')]
    #[ORM\JoinColumn(name: 'id_user', referencedColumnName: 'id', unique: true, nullable: true, onDelete: 'CASCADE')]
    private ?User $user = null;

    /**
     * Приоритет: 100 | 200 | 300
     */
    #[ORM\Column(name: 'priority', type: Types::INTEGER, options: ['default' => 100])]
    #[Assert\Choice(choices: [100, 200, 300], message: 'Приоритет должен быть 100, 200, 300')]
    private int $priority = 100;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getUser(): ?User
    {
        return $this->user;
    }

    public function setUser(User $user): static
    {
        $this->user = $user;
        return $this;
    }

    public function getPriority(): int
    {
        return $this->priority;
    }

    public function setPriority(int $priority): static
    {
        $this->priority = $priority;
        return $this;
    }

}
