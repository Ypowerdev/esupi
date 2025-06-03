<?php

namespace App\DataFixtures;

use App\Entity\Department;
use App\Entity\SubDept;
use App\Entity\User;
use App\Entity\Role;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class UserFixture extends Fixture
{

    private UserPasswordHasherInterface $passwordHasher;

    public function __construct(UserPasswordHasherInterface $passwordHasher)
    {
        $this->passwordHasher = $passwordHasher;
    }

    public function getDependencies(): array
    {
        return [
            DepartmentFixture::class,
            SubDeptFixture::class,
        ];
    }

    public function load(ObjectManager $manager): void
    {
        // Создаём роли
        $adminRole = new Role();
        $adminRole->setName('ROLE_ADMIN');

        $hrRole = new Role();
        $hrRole->setName('ROLE_HR');

        $polygraphologistRole = new Role();
        $polygraphologistRole->setName('ROLE_POLYGRAPHOLOGIST');

        $curatorRole = new Role();
        $curatorRole->setName('ROLE_CURATOR');

        $manager->persist($adminRole);
        $manager->persist($hrRole);
        $manager->persist($polygraphologistRole);
        $manager->persist($curatorRole);

        $manager->flush();


        $user = new User();
        $user->setUsername('admin');
        $user->setEmail('admin@example.com');
        $user->setFullName('Administrator');
        $hashedPassword = $this->passwordHasher->hashPassword($user, 'password');
        $user->setPassword($hashedPassword);
        $user->setCreatedAt(new \DateTimeImmutable());
        $user->addRole($adminRole);
        $user->setDepartment($this->getReference('dep_hr', Department::class));
        $user->setSubDept($this->getReference('sub_hr_1', SubDept::class));
        $manager->persist($user);

        $user = new User();
        $user->setUsername('hr');
        $user->setEmail('hr@example.com');
        $user->setFullName('HR');
        $hashedPassword = $this->passwordHasher->hashPassword($user, 'password');
        $user->setPassword($hashedPassword);
        $user->setCreatedAt(new \DateTimeImmutable());
        $user->addRole($hrRole);
        $user->setDepartment($this->getReference('law', Department::class));
        $user->setSubDept($this->getReference('law_1', SubDept::class));
        $manager->persist($user);

        $user = new User();
        $user->setUsername('polygraphologist');
        $user->setEmail('polygraphologist@xample.com');
        $user->setFullName('Polygraphologist');
        $hashedPassword = $this->passwordHasher->hashPassword($user, 'password');
        $user->setPassword($hashedPassword);
        $user->setCreatedAt(new \DateTimeImmutable());
        $user->addRole($polygraphologistRole);
        $user->setDepartment($this->getReference('digital', Department::class));
        $user->setSubDept($this->getReference('digital_1', SubDept::class));
        $manager->persist($user);

        $user = new User();
        $user->setUsername('curator');
        $user->setEmail('curator@example.com');
        $user->setFullName('curator');
        $hashedPassword = $this->passwordHasher->hashPassword($user, 'password');
        $user->setPassword($hashedPassword);
        $user->setCreatedAt(new \DateTimeImmutable());
        $user->addRole($curatorRole);
        $user->setDepartment($this->getReference('digital', Department::class));
        $user->setSubDept($this->getReference('digital_1', SubDept::class));
        $manager->persist($user);

        $manager->flush();
    }

}
