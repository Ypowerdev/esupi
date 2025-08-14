<?php

namespace App\Entity;

use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'candidates')]
class Candidate
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: 'integer')]
    private ?int $id = null;

    #[ORM\Column(name: "fio_1", type: "string", length: 255, nullable: false)]
    private string $fio1;

    #[ORM\Column(name: "fio_2", type: "string", length: 255, nullable: false)]
    private string $fio2;

    #[ORM\Column(name: "fio_3", type: 'string', length: 255, nullable: true)]
    private ?string $fio3 = null;

    #[ORM\Column(type: 'date', nullable: true)]
    private ?\DateTimeInterface $birthDate = null;

    #[ORM\Column(type: 'string', length: 255, nullable: true)]
    private ?string $email = null;

    #[ORM\Column(type: 'string', length: 255, nullable: true)]
    private ?string $phone = null;

    #[ORM\Column(name: 'resume_url',type: 'string', length: 255, nullable: true)]
    private ?string $resumeUrl = null;

    #[ORM\Column(name: 'resume_file_path', type: 'string', length: 255, nullable: true)]
    private ?string $resumeFilePath = null;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(name: 'created_by', referencedColumnName: 'id', nullable: false)]
    private ?User $createdBy = null;

    #[ORM\Column(type: Types::DATETIME_MUTABLE, options: ['default' => 'CURRENT_TIMESTAMP'])]
    private \DateTimeInterface $createdAt;

    #[ORM\Column(type: Types::DATETIME_MUTABLE, options: ['default' => 'CURRENT_TIMESTAMP'])]
    private \DateTimeInterface $updatedAt;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getFullName(): string
    {
        $name = "{$this->fio1} {$this->fio2}";
        if ($this->fio3) {
            $name .= " {$this->fio3}";
        }

        return $name;
    }

    public function setSecondName(string $fio2): static
    {
        $this->fio2 = $fio2;
        return $this;
    }

    public function setFirstName(string $fio1): static
    {
        $this->fio1 = $fio1;
        return $this;
    }

    public function setMiddleName(string $fio3): static
    {
        $this->fio3= $fio3;
        return $this;
    }

    public function getBirthDate(): ?\DateTimeInterface
    {
        return $this->birthDate;
    }

    public function setPhoneNumber(string $phoneNumber): static
    {
        $this->phone = $phoneNumber;
        return $this;
    }

    public function getPhoneNumber(): ?string
    {
        return $this->phone;
    }

    public function setEmail(string $email): static
    {
        $this->email = $email;
        return $this;
    }

    public function getEmail(): ?string
    {
        return $this->email;
    }

    public function setBirthDate(?\DateTimeInterface $birthDate): static
    {
        $this->birthDate = $birthDate;
        return $this;
    }

    public function getResumePath(): ?string
    {
        return $this->resumePath;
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

    public function setCreatedBy(?User $createdBy): static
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
