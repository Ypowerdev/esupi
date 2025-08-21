<?php

namespace App\Entity;

use App\Enum\ExaminationStatusType;
use App\Repository\ExaminationRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Cache\TimestampCacheEntry;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Context\ExecutionContextInterface;
use Symfony\Component\Validator\Constraints as Assert;
use App\Validator\Constraints as AppAssert;

#[ORM\Entity(repositoryClass: ExaminationRepository::class)]
#[ORM\Table(name: 'examinations')]
#[ORM\HasLifecycleCallbacks]
class Examination
{

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: Candidate::class)]
    #[ORM\JoinColumn(name: 'candidate', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    #[Assert\NotNull]
    private ?Candidate $candidate = null;

    #[ORM\Column(name: 'examination_date', type: Types::DATE_MUTABLE)]
    #[Assert\NotNull]
    #[Assert\Type(\DateTimeInterface::class)]
    private ?\DateTimeInterface $examinationDate = null;

    #[ORM\ManyToOne(targetEntity: TimeSlot::class)]
    #[ORM\JoinColumn(name: 'time_slot', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    #[Assert\NotNull]
    private ?TimeSlot $timeSlot = null;

    #[ORM\ManyToOne(targetEntity: ExaminationType::class)]
    #[ORM\JoinColumn(name: 'examination_type_id', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    #[Assert\NotNull]
    private ?ExaminationType $examinationType = null;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(name: 'polygraphist_id', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    #[Assert\NotNull]
    private ?User $polygraphist = null;

    #[ORM\Column(type: Types::STRING, enumType: null, options: ['default' => 'scheduled'], columnDefinition: "examination_status NOT NULL DEFAULT 'scheduled'")]
    #[Assert\NotBlank]
    #[Assert\Choice(['scheduled', 'completed', 'canceled'])]
    private string $status = 'scheduled';

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(name: 'hr_specialist_id', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    #[Assert\NotNull]
    private ?User $hrSpecialist = null;

    // Общие поля
    #[ORM\ManyToOne(targetEntity: Department::class)]
    #[ORM\JoinColumn(name: 'department', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    private Department $department;

    #[ORM\Column(type: 'string', length: 255, nullable: true)]
    private ?string $unit = null;

    #[ORM\Column(type: 'string', length: 255, nullable: true)]
    private ?string $position = null;

    // Переходное
    #[ORM\ManyToOne(targetEntity: Department::class)]
    #[ORM\JoinColumn(name: 'to_department', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    private ?Department $toDepartment = null;

    #[ORM\Column(name: 'to_unit', type: Types::STRING, length: 255, nullable: true)]
    private ?string $toUnit = null;

    #[ORM\Column(name: 'to_position', type: Types::STRING, length: 255, nullable: true)]
    private ?string $toPosition = null;

    // Комментарии (nullable)
    #[ORM\Column(name: 'hr_comment', type: Types::TEXT, nullable: true)]
    private ?string $hrComment = null;

    #[ORM\Column(name: 'polygraph_comment', type: Types::TEXT, nullable: true)]
    private ?string $polygraphComment = null;

    #[ORM\Column(name: 'curator_comment', type: Types::TEXT, nullable: true)]
    private ?string $curatorComment = null;

    #[ORM\Column(name: 'security_comment', type: Types::TEXT, nullable: true)]
    private ?string $securityComment = null;

    #[ORM\ManyToOne(targetEntity: RecommendationType::class)]
    #[ORM\JoinColumn(name: 'recommendation_id', referencedColumnName: 'id', nullable: true, onDelete: 'RESTRICT')]
    private ?RecommendationType $recommendation = null;

    #[ORM\Column(name: 'created_at', type: Types::DATETIME_MUTABLE, options: ['default' => 'CURRENT_TIMESTAMP'])]
    private ?\DateTimeInterface $createdAt = null;

    #[ORM\Column(name: 'updated_at', type: Types::DATETIME_MUTABLE, options: ['default' => 'CURRENT_TIMESTAMP'])]
    private ?\DateTimeInterface $updatedAt = null;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(name: 'updated_by', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    #[Assert\NotNull]
    private ?User $updatedBy = null;


    public function getId(): ?int
    {
        return $this->id;
    }

    public function getCandidate(): ?Candidate
    {
        return $this->candidate;
    }
    public function setCandidate(?Candidate $candidate): self
    {
        $this->candidate = $candidate;
        return $this;
    }

    public function getExaminationDate(): ?\DateTimeInterface
    {
        return $this->examinationDate;
    }
    public function setExaminationDate(\DateTimeInterface $date): self
    {
        $this->examinationDate = $date; return $this;
    }

    public function getTimeSlot(): ?TimeSlot
    {
        return $this->timeSlot;
    }
    public function setTimeSlot(?TimeSlot $slot): self
    {
        $this->timeSlot = $slot;
        return $this;
    }

    public function getExaminationType(): ?ExaminationType
    {
        return $this->examinationType;
    }
    public function setExaminationType(?ExaminationType $type): self
    {
        $this->examinationType = $type;
        return $this;
    }

    public function getPolygraphist(): ?User
    {
        return $this->polygraphist;
    }
    public function setPolygraphist(?User $user): self
    {
        $this->polygraphist = $user; return $this;
    }

    public function getStatus(): string
    {
        return $this->status;
    }
    public function setStatus(string $status): self
    {
        $this->status = $status; return $this;
    }

    public function getHrSpecialist(): ?User
    {
        return $this->hrSpecialist;
    }
    public function setHrSpecialist(?User $user): self
    {
        $this->hrSpecialist = $user;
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

    public function getUnit(): ?string
    {
        return $this->unit;
    }
    public function setUnit(?string $unit): self
    {
        $this->unit = $unit;
        return $this;
    }

    public function getPosition(): ?string
    {
        return $this->position;
    }
    public function setPosition(?string $position): self
    {
        $this->position = $position;
        return $this;
    }

    public function getToDepartment(): ?Department
    {
        return $this->toDepartment;
    }
    public function setToDepartment(?Department $department): self
    {
        $this->toDepartment = $department;
        return $this;
    }

    public function getToUnit(): ?string
    {
        return $this->toUnit;
    }
    public function setToUnit(?string $unit): self
    {
        $this->toUnit = $unit;
        return $this;
    }

    public function getToPosition(): ?string
    {
        return $this->toPosition;
    }
    public function setToPosition(?string $position): self
    {
        $this->toPosition = $position;
        return $this;
    }

    public function getHrComment(): ?string
    {
        return $this->hrComment;
    }
    public function setHrComment(?string $comment): self
    {
        $this->hrComment = $comment;
        return $this;
    }

    public function getPolygraphComment(): ?string
    {
        return $this->polygraphComment;
    }
    public function setPolygraphComment(?string $comment): self
    {
        $this->polygraphComment = $comment;
        return $this;
    }

    public function getCuratorComment(): ?string
    {
        return $this->curatorComment;
    }
    public function setCuratorComment(?string $comment): self
    {
        $this->curatorComment = $comment;
        return $this;
    }

    public function getSecurityComment(): ?string
    {
        return $this->securityComment;
    }
    public function setSecurityComment(?string $comment): self
    {
        $this->securityComment = $comment;
        return $this;
    }

    public function getRecommendation(): ?RecommendationType
    {
        return $this->recommendation;
    }
    public function setRecommendation(?RecommendationType $recommendation): self
    {
        $this->recommendation = $recommendation;
        return $this;
    }

    public function getCreatedAt(): ?\DateTimeInterface
    {
        return $this->createdAt;
    }
    public function setCreatedAt(?\DateTimeInterface $createdAt): self
    {
        $this->createdAt = $createdAt;
        return $this;
    }

    public function getUpdatedAt(): ?\DateTimeInterface
    {
        return $this->updatedAt;
    }
    public function setUpdatedAt(?\DateTimeInterface $updatedAt): self
    {
        $this->updatedAt = $updatedAt;
        return $this;
    }

    public function getUpdatedBy(): ?User
    {
        return $this->updatedBy;
    }
    public function setUpdatedBy(?User $user): self
    {
        $this->updatedBy = $user;
        return $this;
    }

}
