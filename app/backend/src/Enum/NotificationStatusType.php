<?php

namespace App\Enum;

enum NotificationStatusType: string
{
    case Pending = 'pending';
    case Sent = 'sent';
    case Failed = 'failed';
}