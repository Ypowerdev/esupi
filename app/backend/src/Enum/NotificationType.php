<?php

namespace App\Enum;
enum NotificationType: string
{
    case Email = 'email';
    case System = 'system';
}