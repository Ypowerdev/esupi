<?php

namespace App\Controller;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class DefaultController extends AbstractController
{
    #[Route('/', name: 'main')]
    public function index(EntityManagerInterface $entityManager): Response
    {
        $data = [
            'version' => $_ENV['APP_VERSION'],
            'controller_name' => 'DefaultController'
        ];

        return $this->render('base.html.twig', $data);
    }
}
