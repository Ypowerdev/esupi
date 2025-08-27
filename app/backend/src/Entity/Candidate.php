<?php

namespace App\Entity;

use App\Service\EncryptionService;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'candidates')]
#[ORM\HasLifecycleCallbacks]
class Candidate
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: Types::INTEGER)]
    private ?int $id = null;

    #[ORM\Column(name: 'fio_1', type: Types::STRING, length: 100)]
    private string $fio1;

    #[ORM\Column(name: 'fio_2', type: Types::STRING, length: 100)]
    private string $fio2;

    #[ORM\Column(name: 'fio_3', type: Types::STRING, length: 100, nullable: true)]
    private ?string $fio3 = null;

    #[ORM\Column(name: 'birthdate', type: Types::STRING, length: 100, nullable: true)]
    private ?string $birthDate = null;

    #[ORM\Column(name: 'email', type: Types::STRING, length: 100, nullable: true)]
    private ?string $email = null;

    #[ORM\Column(name: 'phone', type: Types::STRING, length: 20, nullable: true)]
    private ?string $phone = null;

    #[ORM\Column(name: 'resume_url', type: Types::TEXT, nullable: true)]
    private ?string $resumeUrl = null;

    #[ORM\Column(name: 'resume_file_path', type: Types::TEXT, nullable: true)]
    private ?string $resumeFilePath = null;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(name: 'created_by', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    private ?User $createdBy = null;

    #[ORM\Column(name: 'created_at', type: Types::DATETIME_MUTABLE, options: ['default' => 'CURRENT_TIMESTAMP'])]
    private \DateTimeInterface $createdAt;

    #[ORM\Column(name: 'updated_at', type: Types::DATETIME_MUTABLE, options: ['default' => 'CURRENT_TIMESTAMP'])]
    private \DateTimeInterface $updatedAt;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getFullName(): string
    {
        return trim($this->fio1.' '.$this->fio2.' '.($this->fio3 ?? ''));
    }

    public function setFirstName(string $fio1): self
    {
        $this->fio1 = $fio1;
        return $this;
    }

    public function setSecondName(string $fio2): self
    {
        $this->fio2 = $fio2;
        return $this;
    }

    public function setMiddleName(?string $fio3): self
    {
        $this->fio3=$fio3;
        return $this;
    }

    public function getBirthDate(): ?string
    {
        return $this->birthDate;
    }

    public function setBirthDate(?string $birthDate): self
    {
        $this->birthDate = $birthDate;
        return $this;
    }

    public function setPhoneNumber(?string $phoneNumber): self
    {
        $this->phone = $phoneNumber;
        return $this;
    }

    public function getPhoneNumber(): ?string
    {
        return $this->phone;
    }

    public function getEmail(): ?string
    {
        return $this->email;
    }
    public function setEmail(?string $email): self
    {
        $this->email = $email;
        return $this;
    }

    public function getResumeUrl(): ?string
    {
        return $this->resumeUrl;
    }
    public function setResumeUrl(?string $url): self
    {
        $this->resumeUrl = $url;
        return $this;
    }

    public function getResumePath(): ?string
    {
        return $this->resumeFilePath;
    }

    public function setResumeFilePath(?string $resumeFilePath): static
    {
        $this->resumeFilePath = $resumeFilePath;
        return $this;
    }

    public function getCreatedBy(): ?User
    {
        return $this->createdBy;
    }

    public function setCreatedBy(?User $createdBy): self
    {
        $this->createdBy = $createdBy;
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

    public function getUpdatedAt(): \DateTimeInterface
    {
        return $this->updatedAt;
    }

    public function setUpdatedAt(\DateTimeInterface $updatedAt): static
    {
        $this->updatedAt = $updatedAt;
        return $this;
    }
}
