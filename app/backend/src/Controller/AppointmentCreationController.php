<?php

namespace App\Controller;

use App\Entity\Appointment;
use App\Entity\Candidate;
use App\Entity\TimeSlot;
use App\Entity\User;
use App\Enum\AppointmentStatusType;
use App\Repository\AppointmentRepository;
use App\Repository\AvailableSlotRepository;
use App\Repository\CalendarDayRepository;
use App\Repository\TimeSlotRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class AppointmentCreationController extends AbstractController
{
    #[Route('api/appointment/create', name: 'app_appointment_create', methods: ['POST'])]
    #[IsGranted('ROLE_HR')]
    public function registerAppointment(
        Request $request,
        EntityManagerInterface $em,
        AvailableSlotRepository $slotRepo
    ): Response {
        $currentUser = $this->getUser();
        if (!$currentUser instanceof User) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $data = json_decode($request->getContent(), true);
        $slot = $slotRepo->findOpenById((int)($data['slot_id'] ?? 0));

        if (!$slot || !$slot->isOpen()) {
            return $this->json(['error' => 'Слот уже занят или не существует'], 400);
        }

        try {
            $candidate = (new Candidate())
                ->setFirstName($data['first_name'])
                ->setSecondName($data['second_name'])
                ->setMiddleName($data['middle_name'])
                ->setBirthDate(new \DateTime($data['birth_date']))
                ->setEmail($data['email'])
                ->setPhoneNumber($data['phone'])
                ->setCreatedBy($currentUser);

            $em->persist($candidate);
            $em->flush();

            $appointment = (new Appointment())
                ->setCandidate($candidate)
                ->setSlot($slot)
                ->setCreatedBy($currentUser)
                ->setStatus(AppointmentStatusType::Scheduled);

            $em->persist($appointment);

            $slot->setIsOpen(false); // закрываем слот

            $em->flush();

            return $this->json([
                'status' => 'Запись успешно создана',
                'data' => [
                    'candidate_id' => $candidate->getId(),
                    'candidate_name' => $candidate->getFullName(),
                    'slot_id' => $appointment->getSlot()->getId(),
                ]
            ]);
        } catch (\Exception $e) {
            return $this->json(['error' => 'Ошибка создания записи', 'details' => $e->getMessage()], 500);
        }
    }

    #[Route('/api/appointments', name: 'get_all_appointments', methods: ['GET'])]
    public function getAllAppointments(AppointmentRepository $appointmentRepository): Response
    {
        $appointments = $appointmentRepository->findAll();

        $data = array_map(function (Appointment $appointment) {
            return [
                'id' => $appointment->getId(),
                'candidate' => $appointment->getCandidate()->getFullName(),
                'status' => $appointment->getStatus()->value,
                'slot_id' => $appointment->getSlot()->getId(),
                'created_at' => $appointment->getCreatedAt()?->format('Y-m-d H:i:s'),
            ];
        }, $appointments);

        return $this->json($data);
    }

    #[Route('/api/appointments/{id}', name: 'get_appointment_by_id', methods: ['GET'])]
    public function getAppointmentById(
        AppointmentRepository $appointmentRepository,
        AvailableSlotRepository $slotRep,
        CalendarDayRepository $calendarDayRep,
        TimeSlotRepository $timeSlotRep,
        int $id
    ): Response {
        $appointment = $appointmentRepository->find($id);
        $slot = $slotRep->findOpenById($appointment->getSlot()->getId());
        $day = $calendarDayRep->findOneById($slot->getCalendarDay()->getId());
        $timeSlot = $timeSlotRep->findOneById($slot->getTimeSlot()->getId());

        $data = [
            'id' => $appointment->getId(),
            'candidate' => $appointment->getCandidate()->getFullName(),
            'status' => $appointment->getStatus()->value,
            'slot' => [
                'id' => $slot->getId(),
                'day' => $day->getDate()->format('Y-m-d'),
                'time' => $timeSlot->getStartTime()->format('H:i') . ' - ' . $timeSlot->getEndTime()->format('H:i')
            ],
            'created_at' => $appointment->getCreatedAt()?->format('Y-m-d H:i:s'),
        ];

        return $this->json($data);
    }

}
