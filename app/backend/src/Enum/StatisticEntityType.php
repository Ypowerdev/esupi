<?php

namespace App\Enum;

enum StatisticEntityType: string
{
    case Department = 'department';
    case User = 'user';
    case Candidate = 'candidate';
    case Appointment = 'appointment';
    // При необходимости добавить другие сущности
}