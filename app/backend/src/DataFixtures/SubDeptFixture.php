<?php

namespace App\DataFixtures;

use App\Entity\Department;
use App\Entity\SubDept;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;

class SubDeptFixture extends Fixture
{
    public function getDependencies(): array
    {
        return [DepartmentFixture::class];
    }
    public function load(ObjectManager $manager): void
    {
        $sub = new SubDept();
        $sub->setName('HR-группа 1');
        $sub->setDepartment($this->getReference('dep_hr', Department::class));
        $manager->persist($sub);

        $this->addReference('sub_hr_1', $sub);


        $sub = new SubDept();
        $sub->setName('Юридический-группа 1');
        $sub->setDepartment($this->getReference('law', Department::class));
        $manager->persist($sub);

        $this->addReference('law_1', $sub);


        $sub = new SubDept();
        $sub->setName('Цифролаб-группа 1');
        $sub->setDepartment($this->getReference('digital', Department::class));
        $manager->persist($sub);

        $this->addReference('digital_1', $sub);

        $manager->flush();
    }


}
