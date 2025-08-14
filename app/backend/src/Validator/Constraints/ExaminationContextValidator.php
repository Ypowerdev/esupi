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

        $hasDepartment   = null !== $value->getDepartment();
        $hasPosition     = null !== $value->getPosition();
        $hasToDepartment = null !== $value->getToDepartment();
        $hasToPosition   = null !== $value->getToPosition();
        $hasAnyToFields  = $hasToDepartment || $hasToPosition || null !== $value->getToUnit();

        // planned / input
        if (in_array($typeLower, $constraint->plannedAliases, true)) {
            if (!$hasDepartment || !$hasPosition) {
                $this->context->buildViolation($constraint->messageMissingCommon)
                    ->setParameter('{{ type }}', $type)
                    ->atPath(!$hasDepartment ? 'department' : 'position')
                    ->addViolation();
            }
            if ($hasAnyToFields) {
                $this->context->buildViolation($constraint->messageForbiddenToFields)
                    ->setParameter('{{ type }}', $type)
                    ->atPath($hasToDepartment ? 'toDepartment' : ($hasToPosition ? 'toPosition' : 'toUnit'))
                    ->addViolation();
            }
            return;
        }

        // transition
        if ($typeLower === $constraint->transitionAlias) {
            if (!$hasDepartment) {
                $this->context->buildViolation($constraint->messageMissingCommon)
                    ->setParameter('{{ type }}', $type)
                    ->atPath('department')
                    ->addViolation();
            }
            if (!$hasToDepartment || !$hasToPosition) {
                $this->context->buildViolation($constraint->messageTransitionMissing)
                    ->atPath(!$hasToDepartment ? 'toDepartment' : 'toPosition')
                    ->addViolation();
            }
        }
    }
}