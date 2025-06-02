<?php

namespace App\Enum;

enum CandidateResultType:string
{
    case Recommended = 'recommended';
    case NotRecommended = 'not_recommended';
    case Conditional = 'conditional';
}