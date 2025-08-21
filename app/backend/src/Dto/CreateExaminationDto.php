<?php

namespace App\Dto;

use Symfony\Component\Validator\Constraints as Assert;

final class CreateExaminationDto
{
    #[Assert\NotBlank]
    #[Assert\Positive]
    public int $candidateId;

    #[Assert\NotBlank]
    #[Assert\Date] // 'YYYY-MM-DD'
    public string $examinationDate;

    #[Assert\NotBlank]
    #[Assert\Positive]
    public int $timeSlotId;

    #[Assert\NotBlank]
    #[Assert\Positive]
    public int $examinationTypeId;

    // Общие
    #[Assert\NotBlank]
    #[Assert\Positive]
    public int $department;

    public ?string $unit = null;

    public ?string $position = null;

    public ?int $toDepartment = null;
    public ?string $toUnit = null;
    public ?string $toPosition = null;

    public ?string $hrComment = null;

}