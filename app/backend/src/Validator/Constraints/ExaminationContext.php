<?php

namespace App\Validator\Constraints;

use Symfony\Component\Validator\Constraint;

/**
 * @Annotation
 * @Target({"CLASS"})
 */
class ExaminationContext extends Constraint
{
    public string $messageMissingCommon = 'Для типа "{{ type }}" необходимо заполнить: department и position.';
    public string $messageTransitionMissing = 'Для переходного исследования необходимо заполнить: to_department и to_position.';
    public string $messageForbiddenToFields = 'Поля "to_department", "to_unit", "to_position" нельзя заполнять для типа "{{ type }}".';
    public string $messageTypeUnknown = 'Не удалось определить тип исследования. Укажите examinationType.';
    public array $plannedAliases = ['planned', 'input'];
    public string $transitionAlias = 'transition';

    public function validatedBy(): string
    {
        return static::class.'Validator';
    }

    public function getTargets(): string
    {
        return self::CLASS_CONSTRAINT;
    }
}