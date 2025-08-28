<?php

namespace App\Security\Voter;

use Symfony\Component\Security\Core\Authentication\Token\TokenInterface;
use Symfony\Component\Security\Core\Authorization\Voter\Voter;
use Symfony\Component\Security\Core\User\UserInterface;

class HrListVoter extends Voter
{
    public const string HR_LIST = 'HR_LIST';

    protected function supports(string $attribute, mixed $subject): bool
    {
        return $attribute === self::HR_LIST;
    }

    protected function voteOnAttribute(string $attribute, mixed $subject, TokenInterface $token): bool
    {
        $user = $token->getUser();
        if (!$user instanceof UserInterface) {
            return false;
        }

        return in_array('ROLE_CURATOR', $user->getRoles(), true)
            || in_array('ROLE_ADMIN', $user->getRoles(), true)
            || in_array('ROLE_SECURITY', $user->getRoles(), true);
    }
}
