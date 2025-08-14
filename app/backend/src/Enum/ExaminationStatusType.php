<?php

namespace App\Enum;

enum ExaminationStatusType:string
{
    case SCHEDULED = 'scheduled';
    case COMPLETED = 'completed';
    case CANCELED = 'canceled';
}
