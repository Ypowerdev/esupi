<?php

namespace App\Entity;

use App\Repository\ExaminationTypeRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: ExaminationTypeRepository::class)]
#[ORM\Table(name: 'examination_types')]
class ExaminationType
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
        name: 'type_value',
        type: 'string',
        length: 50,
        unique: true,
        nullable: false,
        options: ['fixed' => false],
        columnDefinition: 'examination_type'
    )]
    #[Assert\NotBlank]
    #[Assert\Choice(['planned', 'input', 'transition'])]
    private ?string $typeValue = null;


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

    public function getTypeValue(): ?string
    {
        return $this->typeValue;
    }

    public function setTypeValue(string $value): self
    {
        $this->typeValue = $value;
        return $this;
    }

}
