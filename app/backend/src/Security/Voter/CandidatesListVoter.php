<?php

namespace App\Security\Voter;

use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\Security\Core\Authentication\Token\TokenInterface;
use Symfony\Component\Security\Core\Authorization\Voter\Voter;
use Symfony\Component\Security\Core\User\UserInterface;



final class CandidatesListVoter extends Voter
{
    public const string ATTRIBUTE = 'CANDIDATES_LIST';

    public function __construct(private readonly Security $security) {}

    protected function supports(string $attribute, mixed $subject): bool
    {
        // subject здесь не нужен, поэтому игнорируем
        return $attribute === self::ATTRIBUTE;
    }

    protected function voteOnAttribute(string $attribute, mixed $subject, TokenInterface $token): bool
    {
        $user = $token->getUser();
        if (!$user instanceof UserInterface) {
            return false;
        }

        // Правило доступа: ADMIN|CURATOR|SECURITY|HR|POLYGRAPHOLOGIST
        return
            $this->security->isGranted('ROLE_ADMIN')
            || $this->security->isGranted('ROLE_CURATOR')
            || $this->security->isGranted('ROLE_SECURITY')
            || $this->security->isGranted('ROLE_HR')
            || $this->security->isGranted('ROLE_POLYGRAPHOLOGIST');
    }
}
