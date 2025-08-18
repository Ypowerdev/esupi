<?php

namespace App\Entity;

use App\Repository\RecomendationTypeRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: RecomendationTypeRepository::class)]
#[ORM\Table(name: 'recommendation_types')]
class RecommendationType
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(type: Types::STRING,length: 255, nullable: false)]
    private string $title;

    #[ORM\Column(name: 'default_on', type: Types::BOOLEAN, options: ['default' => true])]
    private bool $defaultOn;

    #[ORM\Column(
        name: 'recommendation_value',
        type: 'string',
        length: 50,
        unique: true,
        nullable: false,
        options: ['fixed' => false],
        columnDefinition: 'recommendation_type'
    )]
    #[Assert\NotBlank]
    #[Assert\Choice(['recommended', 'not recommended', 'there are risks'])]
    private ?string $recommendationValue = null;


    public function getId(): ?int
    {
        return $this->id;
    }

    public function getTitle(): ?string
    {
        return $this->title;
    }

    public function setTitle(string $title): self
    {
        $this->title = $title;
        return $this;
    }

    public function isDefaultOn(): bool
    {
        return $this->defaultOn;
    }

    public function setDefaultOn(bool $defaultOn): self
    {
        $this->defaultOn = $defaultOn;
        return $this;
    }

    public function getRecommendationValue(): ?string
    {
        return $this->recommendationValue;
    }

    public function setRecommendationValue(string $value): self
    {
        $this->recommendationValue = $value;
        return $this;
    }
}
