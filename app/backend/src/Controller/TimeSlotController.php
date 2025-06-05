<?php

namespace App\Controller;

use App\Entity\TimeSlot;
use App\Entity\User;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use App\Repository\TimeSlotRepository;

final class TimeSlotController extends AbstractController
{
    #[Route('api/time/slots', name: 'app_time_slot')]
    public function getAllTimeSlots (
        #[CurrentUser] ?User $currentUser,
        TimeSlotRepository $timeSlotRepository
    ): Response {
            if (!$currentUser) {
                return new JsonResponse(['status' => 'Пользователь не авторизован'], 401);
            }

            $timeSlots = $timeSlotRepository->findAll();

            $timeSlotsArray = array_map(fn(TimeSlot $t) => [
                'id' => $t->getId(),
                 $t->getLabel() => [
                    'start_time' =>  $t->getStartTime()->format('H:i'),
                    'end_time' =>  $t->getEndTime()->format('H:i'),
                 ],

            ], $timeSlots);

            return new JsonResponse($timeSlotsArray);
    }
}
