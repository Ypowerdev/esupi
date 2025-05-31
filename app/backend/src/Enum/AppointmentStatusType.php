<?php

namespace App\Enum;

enum AppointmentStatusType: string
{
    case Completed = 'completed';
    case Cancelled = 'cancelled';
    case Scheduled = 'scheduled';
}