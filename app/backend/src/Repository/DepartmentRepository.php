<?php

namespace App\Repository;

use App\Entity\Department;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Department>
 */
class DepartmentRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Department::class);
    }

    public function findTreeAsArray(): array
    {

        $rows = $this->getEntityManager()->getConnection()->fetchAllAssociative(
            'SELECT id, id_parent, name FROM departments'
        );

        $nodes = [];
        $forest = [];

        foreach ($rows as $r) {
            $id       = (int) $r['id'];
            $parentId = $r['id_parent'] !== null ? (int) $r['id_parent'] : null;

            if (!isset($nodes[$id])) {
                $nodes[$id] = ['id' => $id, 'name' => $r['name'], 'children' => []];
            } else {
                $nodes[$id]['name'] = $r['name'];
            }

            if ($parentId === null) {
                $forest[] = &$nodes[$id];
            } else {
                if (!isset($nodes[$parentId])) {
                    $nodes[$parentId] = ['id' => $parentId, 'name' => null, 'children' => []];
                }
                $nodes[$parentId]['children'][] = &$nodes[$id];
            }
        }

        $sort = function (&$list) use (&$sort) {
            usort($list, fn($a,$b) => strcmp($a['name'] ?? '', $b['name'] ?? ''));
            foreach ($list as &$n) {
                if (!empty($n['children'])) $sort($n['children']);
            }
        };
        $sort($forest);

        array_walk_recursive($forest, fn(&$v) => $v = $v);

        return $forest;
    }




}
