<?php

namespace App\DataFixtures;

use App\Entity\Department;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;

class DepartmentFixture extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $dep1 = new Department();
        $dep1->setName('HR Отдел');
        $manager->persist($dep1);
        $this->addReference('dep_hr', $dep1);

        $dep2 = new Department();
        $dep2->setName('Юридический отдел');
        $manager->persist($dep2);
        $this->addReference('law', $dep2);

        $dep3 = new Department();
        $dep3->setName('ООО Цифролаб');
        $manager->persist($dep3);
        $this->addReference('digital', $dep3);

        $manager->flush();
    }
}
