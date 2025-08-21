<?php

namespace App\Validator\Constraints;

use App\Entity\Examination;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;
use Symfony\Component\Validator\Exception\UnexpectedValueException;

class ExaminationContextValidator extends ConstraintValidator
{
    public function validate($value, Constraint $constraint): void
    {
        if (!$constraint instanceof ExaminationContext) {
            throw new UnexpectedTypeException($constraint, ExaminationContext::class);
        }
        if (null === $value) {
            return;
        }
        if (!$value instanceof Examination) {
            throw new UnexpectedValueException($value, Examination::class);
        }

        $typeEntity = $value->getExaminationType();
        $type = $typeEntity?->getTypeValue();

        if (!$type) {
            $this->context->buildViolation($constraint->messageTypeUnknown)
                ->atPath('examinationType')
                ->addViolation();
            return;
        }

        $typeLower = mb_strtolower($type);

        // planned/input fields
        $hasDepartment = null !== $value->getDepartment();
        $hasUnit       = null !== $value->getUnit();
        $hasPosition   = null !== $value->getPosition();

        // transition fields
        $hasToDepartment = null !== $value->getToDepartment();
        $hasToUnit       = null !== $value->getToUnit();
        $hasToPosition   = null !== $value->getToPosition();

        $hasAnyPlannedFields = $hasDepartment || $hasUnit || $hasPosition;
        $hasAnyToFields      = $hasToDepartment || $hasToUnit || $hasToPosition;

        // planned / input
        if (\in_array($typeLower, $constraint->plannedAliases, true)) {
            // required: department, unit, position
            if (!$hasDepartment || !$hasUnit || !$hasPosition) {
                $this->context->buildViolation($constraint->messageMissingCommon)
                    ->setParameter('{{ type }}', $type)
                    ->atPath(!$hasDepartment ? 'department' : (!$hasUnit ? 'unit' : 'position'))
                    ->addViolation();
            }


            if ($hasAnyToFields) {
                $this->context->buildViolation($constraint->messageForbiddenToFields)
                    ->setParameter('{{ type }}', $type)
                    ->atPath($hasToDepartment ? 'toDepartment' : ($hasToUnit ? 'toUnit' : 'toPosition'))
                    ->addViolation();
            }
            return;
        }

        // transition
        if ($typeLower === $constraint->transitionAlias) {
            // required: to_department, to_unit, to_position
            if (!$hasToDepartment || !$hasToUnit || !$hasToPosition) {
                $this->context->buildViolation($constraint->messageTransitionMissing)
                    ->atPath(!$hasToDepartment ? 'toDepartment' : (!$hasToUnit ? 'toUnit' : 'toPosition'))
                    ->addViolation();
            }

            // forbid planned/input fields for transition
            if ($hasAnyPlannedFields) {
                $this->context->buildViolation($constraint->messageForbiddenToFields)
                    ->setParameter('{{ type }}', $type)
                    ->atPath($hasDepartment ? 'department' : ($hasUnit ? 'unit' : 'position'))
                    ->addViolation();
            }
        }
    }
}
