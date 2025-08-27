<?php

namespace App\Entity;

use App\Repository\UserRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Symfony\Component\Security\Core\User\UserInterface;
use Symfony\Component\Security\Core\User\PasswordAuthenticatedUserInterface;

#[ORM\Entity(repositoryClass: UserRepository::class)]
#[ORM\Table(name: 'users')]
#[ORM\HasLifecycleCallbacks]
class User implements UserInterface, PasswordAuthenticatedUserInterface
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: Types::INTEGER)]
    private ?int $id = null;

    #[ORM\Column(name: 'username', type: Types::STRING, length: 50, unique: true)]
    private string $username;

    #[ORM\Column(name: 'password_hash', type: Types::STRING, length: 255)]
    private string $passwordHash;

    #[ORM\Column(name: 'full_name', type: Types::STRING, length: 100)]
    private string $fullName;

    #[ORM\ManyToOne(targetEntity: Role::class)]
    #[ORM\JoinColumn(name: 'role', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    private Role $role;

    #[ORM\Column(name: 'phone', type: Types::STRING, length: 20, nullable: true)]
    private ?string $phone = null;

    #[ORM\Column(name: 'email', type: Types::STRING, length: 100, unique: true)]
    private string $email;

    #[ORM\ManyToOne(targetEntity: Department::class)]
    #[ORM\JoinColumn(name: 'department', referencedColumnName: 'id', nullable: true, onDelete: 'CASCADE')]
    private ?Department $department = null;

    #[ORM\Column(name: 'is_active', type: Types::BOOLEAN, options: ['default' => true])]
    private bool $isActive = true;

    #[ORM\Column(name: 'created_at', type: Types::DATETIME_MUTABLE, options: ['default' => 'CURRENT_TIMESTAMP'])]
    private \DateTimeInterface $createdAt;

    #[ORM\Column(name: 'updated_at', type: Types::DATETIME_MUTABLE, options: ['default' => 'CURRENT_TIMESTAMP'])]
    private \DateTimeInterface $updatedAt;

    #[ORM\Column(name: 'availability', type: Types::JSON, options: ['default' => '{}'])]
    private array $availability = [];

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getUserIdentifier(): string
    {
        return $this->username;
    }

    public function getUsername(): string
    {
        return $this->username;
    }

    public function setUsername(string $username): self
    {
        $this->username = $username;
        return $this;
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    public function setEmail(string $email): self
    {
        $this->email = $email;
        return $this;
    }

    public function getFullName(): string
    {
        return $this->fullName;
    }

    public function setFullName(string $fullName): self
    {
        $this->fullName = $fullName;
        return $this;
    }

    public function getPassword(): string
    {
        return $this->passwordHash;
    }

    public function setPassword(string $password): self
    {
        $this->passwordHash = $password;
        return $this;
    }

    public function getPhone(): string
    {
        return $this->phone;
    }

    public function setPhone(string $phone): self
    {
        $this->phone = $phone;
        return $this;
    }

    public function isActive(): bool
    {
        return $this->isActive;
    }
    public function setIsActive(bool $isActive): self
    {
        $this->isActive = $isActive;
        return $this;
    }

    public function getCreatedAt(): \DateTimeInterface
    {
        return $this->createdAt;
    }

    public function setCreatedAt(\DateTimeInterface $createdAt): static
    {
        $this->createdAt = $createdAt;
        return $this;
    }

    /**
     * @return string[]
     */
    public function getRoles(): array
    {
        $names = [$this->role->getName()]; // например, 'ROLE_ADMIN'
        $names[] = 'ROLE_USER';
        return array_values(array_unique($names));
    }

    public function getRoleEntity(): Role
    {
        return $this->role;
    }

    public function setRole(Role $role): self
    {
        $this->role = $role;
        return $this;
    }

    public function getDepartment(): ?Department
    {
        return $this->department;
    }

    public function setDepartment(?Department $department): self
    {
        $this->department = $department;
        return $this;
    }

    public function eraseCredentials(): void
    {
        // Очищаем временные/чувствительные данные, если есть
    }

    public function getAvailability(): array
    {
        return $this->availability;
    }

    public function setAvailability(array $availability): self
    {
        $this->availability = $availability;
        return $this;
    }

    public function getDayAvailability(string $day): ?int
    {
        return $this->availability[$day] ?? null;
    }

    public function setDayAvailability(string $day, int $value): self
    {
        $this->availability[$day] = $value;
        return $this;
    }

    public function hasDayAvailability(string $day): bool
    {
        return array_key_exists($day, $this->availability);
    }

    public function removeDayAvailability(string $day): self
    {
        if ($this->hasDayAvailability($day)) {
            unset($this->availability[$day]);
        }
        return $this;
    }

    public function getAvailableDays(): array
    {
        return array_keys($this->availability);
    }

    public function hasAvailability(): bool
    {
        return !empty($this->availability);
    }

    public function clearAvailability(): self
    {
        $this->availability = [];
        return $this;
    }

    public function getAvailabilityJson(): string
    {
        return json_encode($this->availability, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    }

    public function mergeAvailability(array $newAvailability): self
    {
        $this->availability = array_merge($this->availability, $newAvailability);
        return $this;
    }

    #[ORM\PrePersist]
    public function onPrePersist(): void
    {
        $now = new \DateTimeImmutable();
        $this->updatedAt = $now;
    }

    #[ORM\PreUpdate]
    public function onPreUpdate(): void
    {
        $this->updatedAt = new \DateTimeImmutable();
    }

}
