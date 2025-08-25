<?php

namespace App\Enum;

enum SlotStatus:string
{
    case PENDING  = 'pending';
    case APPROVED = 'approved';
    case REJECTED = 'rejected';

}
