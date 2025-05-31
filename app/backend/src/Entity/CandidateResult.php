<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

use App\Enum\CandidateResultType;

#[ORM\Entity]
#[ORM\Table(name: 'candidate_results')]
class CandidateResult
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: 'integer')]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: Candidate::class)]
    #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
    private ?Candidate $candidate = null;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(name: 'polygraphologist_id', referencedColumnName: 'id')]
    private ?User $polygraphologist = null;

    #[ORM\Column(type: 'string', enumType: CandidateResultType::class)]
    private CandidateResultType $result;

    #[ORM\Column(type: 'text', nullable: true)]
    private ?string $reportText = null;

    #[ORM\Column(type: 'string', length: 255, nullable: true)]
    private ?string $reportFilePath = null;

    #[ORM\Column(type: 'datetime', options: ['default' => 'CURRENT_TIMESTAMP'])]
    private \DateTimeInterface $createdAt;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getCandidate(): ?Candidate
    {
        return $this->candidate;
    }

    public function setCandidate(?Candidate $candidate): static
    {
        $this->candidate = $candidate;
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

    public function getResult(): CandidateResultType
    {
        return $this->result;
    }

    public function setResult(CandidateResultType $result): static
    {
        $this->result = $result;
        return $this;
    }

    public function getReportText(): ?string
    {
        return $this->reportText;
    }

    public function setReportText(?string $reportText): static
    {
        $this->reportText = $reportText;
        return $this;
    }

    public function getReportFilePath(): ?string
    {
        return $this->reportFilePath;
    }

    public function setReportFilePath(?string $reportFilePath): static
    {
        $this->reportFilePath = $reportFilePath;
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
}
