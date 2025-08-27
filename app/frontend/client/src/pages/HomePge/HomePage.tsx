import Loader from "@/components/Loader/Loader";
import { Modal } from "@/components/Modal/Modal";
import { FioForm, Slot } from "@/components/forms/FioForm/FioForm";
import { CloseEventForm } from "@/components/forms/CloseEventForm/CloseEventForm";
import { DateClickArg } from "@fullcalendar/interaction";
import { EventClickArg } from "@fullcalendar/core";
import { useMemo, useRef, useState } from "react";
import {
  FormData,
  CloseEventFormData,
  AddSlotFormData,
} from "@/shared/types/Form/Form";
import {
  getEventsCountByWeekForHr,
  getFormattedDate,
  getFormattedSlot,
  normalizeDate,
} from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { Redirect } from "wouter";
import { toast } from "@/hooks/use-toast";
import {
  addEvent,
  editEvent,
  deleteEvent,
  selectCurrentEvent,
  setCurrentEvent,
} from "@/features/calendar/calendarSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { Calendar } from "@/components/Calendar/Calendar";
import { AddSlotForm } from "@/components/forms/AddSlotForm/AddSlotForm";
import { selectHrSpecialists } from "@/features/hrSpecialists/hrSpecialistsSlice";
import { selectWeeklyLimit } from "@/features/availableRecords/availableRecords";
import { useGetDepartmentsQuery } from "@/features/departments/departmentsApi";
import { CalendarEvent } from "@/shared/types/Calendar/Calendar";
import {
  useCreateExaminationMutation,
  useGetIntervieweesQuery,
} from "@/features/interviewees/IntervieweesApi";
import { useGetTimeSlotsQuery } from "@/features/timeSlots/timeSlots";

const slots: Slot[] = [
  { id: 1, title: "09:00-13:00", defaultOn: true },
  { id: 2, title: "10:00-14:00", defaultOn: true },
  { id: 3, title: "13:00-17:00", defaultOn: true },
  { id: 4, title: "14:00-18:00", defaultOn: true },
  { id: 5, title: "16:00-20:00", defaultOn: false },
];
const slotForSB = [{ id: 6, title: "09:00-18:00", defaultOn: true }];
const testingTypes = [
  { id: 1, title: "Плановый", defaultOn: true, typeValue: "planned" },
  { id: 2, title: "Входной", defaultOn: true, typeValue: "input" },
  { id: 3, title: "Перевод", defaultOn: true, typeValue: "transition" },
  {
    id: 4,
    title: "Служебное расследование",
    defaultOn: true,
    typeValue: "internal investigation",
  },
];
const entrySubtype = ["Внутренний", "Внешний"];

export default function HomePage() {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const [createExamination] = useCreateExaminationMutation();
  const currentEvent = useAppSelector(selectCurrentEvent);
  const [isLoading, setIsLoading] = useState(false);
  const [addEventModal, setAddEventModal] = useState(false);
  const [viewEventModal, setViewEventModal] = useState(false);
  const [editEventModal, setEditEventModal] = useState(false);
  const [closeEventModal, setCloseEventModal] = useState(false);
  const [currentClickDay, setCurrentClickDay] = useState("");
  const [calendarView, setCalendarView] = useState("");
  const [showAddSlotModal, setShowAddSlotModal] = useState(false);
  const { data: intervieweesResponse } = useGetIntervieweesQuery();
  const { data: slotss = [] } = useGetTimeSlotsQuery();
  console.log("sl", slots);

  const intervieweeEvents: CalendarEvent[] = (
    intervieweesResponse?.data ?? []
  ).map((item) => {
    const dateISO = normalizeDate(item.date);
    const [startTime, endTime] = item.slotDuration.split("-");

    return {
      id: String(item.id),
      title: item.fullName,
      start: new Date(`${dateISO}T${startTime}`),
      end: new Date(`${dateISO}T${endTime}`),
      slotDuration: item.slotDuration,
      hrFullName: item.hrFullName,
      polygraphistFullName: item.polygraphistFullName,
      email: item.email,
      status: item.status,
      extendedProps: {
        phone: item.phone,
        birthDate: item.birthDate,
      },
    };
  });

  console.log("in", intervieweesResponse);
  const [pendingEventClick, setPendingEventClick] =
    useState<EventClickArg | null>(null);
  const isPrivileged =
    user?.username === "admin" || user?.username === "curator";
  const { data: departments, error, refetch } = useGetDepartmentsQuery();

  const mockUserId = 2;
  const mockDepartmentId = 3;
  const weeklyLimit = useAppSelector((state) =>
    selectWeeklyLimit(state, mockUserId, mockDepartmentId)
  );

  const eventCountByWeek = getEventsCountByWeekForHr(
    intervieweeEvents,
    mockUserId
  );
  const [selectedHrId, setSelectedHrId] = useState<number | null>(null);
  const calendarRef = useRef<any>(null);

  if (!user) return <Redirect to="/" />;

  const hrSpecialists = useAppSelector(selectHrSpecialists);

  // const getSlotsForHR = (hrId: number, date: string) => {
  //   const hr = hrSpecialists.find((s) => s.id === hrId);
  //   if (!hr) return slots;

  //   const extraSlots = hr.allowedSlots[date] || [];
  //   return [...slots, ...extraSlots];
  // };

  const handleAddEvent = async (data: FormData) => {
    try {
      // const [startTime, endTime] = (data.slotDuration ?? "").split("-");
      // if (!currentClickDay || !startTime || !endTime) {
      //   toast({ title: "Не выбран слот времени", variant: "destructive" });
      //   return;
      // }
      console.log("dtat", data);
      const payload = {
        fullName: data.fullName,
        email: data.email,
        phone: data.extendedProps?.phone,
        // resumeUrl: data.resumeLink || undefined,
        examinationDate: currentClickDay,
        timeSlotId: Number(data.slotDuration?.split("-")[0]), // или id слота
        examinationTypeId: Number(data.recordType),
        // department: Number(data.department),
        // subDepartment: Number(data.institutionType),
        // unit: data.division,
        // position: data.position,
        // comment: data.comment,
      };
      console.log("form", payload);
      await createExamination(payload).unwrap();
      toast({ title: "Создана запись" });
      setAddEventModal(false);
    } catch (error) {
      toast({ title: "Ошибка создания записи!", variant: "destructive" });
    }
  };
  // const handleAddEvent = async (data: FormData) => {
  //   try {
  //     dispatch(
  //       addEvent({
  //         id: String(data.id),
  //         title: `${data.fullName}`,
  //         extendedProps: {
  //           birthDate: data.extendedProps.birthDate,
  //           phone: data.extendedProps.phone,
  //         },
  //         start: new Date(
  //           `${currentClickDay}T${data.slotDuration.split("-")[0]}`
  //         ),
  //         end: new Date(
  //           `${currentClickDay}T${data.slotDuration.split("-")[1]}`
  //         ),
  //         slotDuration: data.slotDuration,
  //         hrFullName: data.hrFullName,
  //         polygraphistFullName: data.polygraphistFullName,
  //       })
  //     );
  //     setAddEventModal(false);
  //   } catch (error) {
  //     toast({ title: "Ошибка создания записи!", variant: "destructive" });
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleClick = (id: string) => {
    const event = intervieweeEvents.find((e: CalendarEvent) => e.id === id);
    if (event) {
      dispatch(setCurrentEvent(event));
      setCurrentClickDay("");
      setViewEventModal(true);
    }
  };
  const handleEditEvent = (data: FormData) => {
    const eventDate = currentClickDay || getFormattedDate(currentEvent.start); // <-- если день не выбран, использовать дату текущего события
    dispatch(
      editEvent({
        id: String(data.id),
        title: data.fullName,
        start: new Date(`${eventDate}T${data.slotDuration.split("-")[0]}`),
        end: new Date(`${eventDate}T${data.slotDuration.split("-")[1]}`),
        slotDuration: data.slotDuration,
        extendedProps: {
          birthDate: data?.extendedProps?.birthDate ?? "",
          phone: data?.extendedProps.phone ?? "",
        },
        hrFullName: data.hrFullName,
        polygraphistFullName: data.polygraphistFullName,
      })
    );
    setEditEventModal(false);
  };

  const handleDeleteEvent = (id: string) => {
    dispatch(deleteEvent(id));
    setViewEventModal(false);
    toast({ title: "Запись удалена!", variant: "default" });
  };

  // function getWeekKey(date: Date): string {
  //   // Получаем воскресенье недели, в которую попадает дата
  //   const d = new Date(date);
  //   const day = d.getDay(); // 0 — вс, 6 — сб
  //   d.setDate(d.getDate() + 7); // ближайшее воскресенье
  //   return d.toISOString().split("T")[0];
  // }

  const handleSelectDay = (info: DateClickArg) => {
    const date = new Date(info.dateStr);
    const prevSunday = new Date(date);
    prevSunday.setDate(date.getDate() - ((date.getDay() + 7) % 7 || 7));
    const key = prevSunday.toISOString().split("T")[0];
    const count = eventCountByWeek?.[key] ?? 0;

    if (weeklyLimit && count >= weeklyLimit) {
      toast({
        title: "Запись на эту дату недоступна!",
        variant: "destructive",
      });
      return;
    }

    setAddEventModal(true);
    setCurrentClickDay(info.dateStr);
  };

  const handleEventClick = (info: EventClickArg) => {
    const calendarApi = calendarRef.current;
    if (!calendarApi) return;

    const currentView = calendarApi.view?.type;
    setCalendarView(currentView);

    if (currentView !== "dayGridWeek") {
      calendarApi.changeView("dayGridWeek", info.event.start);
      setPendingEventClick(info);
    } else {
      const event = intervieweeEvents.find(
        (e: { id: string }) => e.id === info.event.id
      );
      if (event) {
        dispatch(setCurrentEvent(event));
        setViewEventModal(true);
      }
    }
  };

  const handleCloseEvent = (data: CloseEventFormData) => {
    if (!currentEvent) return;
    dispatch(deleteEvent(currentEvent.id));
    setCloseEventModal(false);
    toast({ title: "Запись закрыта!", variant: "default" });
  };

  const handleSlotSubmit = (value: AddSlotFormData) => {
    setShowAddSlotModal(false);
  };

  return (
    <div className="w-full h-full pr-8 pt-6">
      <Calendar
        ref={calendarRef}
        weeklyLimit={weeklyLimit}
        disabledWeeks={eventCountByWeek}
        dateClick={handleSelectDay}
        eventClick={handleEventClick}
        eventDrop={(eventDropInfo) => {
          dispatch(
            setCurrentEvent({
              id: eventDropInfo.event.id,
              title: eventDropInfo.event.title,
              start: new Date(eventDropInfo.event.start ?? ""),
              end: new Date(eventDropInfo.event.end ?? ""),
              slotDuration: getFormattedSlot(eventDropInfo.event.start),
              hrFullName: user.username,
              extendedProps: {
                birthDate: eventDropInfo.event.extendedProps.date,
                phone: eventDropInfo.event.extendedProps.phone,
              },
              polygraphistFullName: "",
            })
          );

          setCurrentClickDay(getFormattedDate(eventDropInfo.event.start));
          setEditEventModal(true);
        }}
        handleClick={handleClick}
        events={intervieweeEvents}
        viewDidMount={(args) => {
          setCalendarView(args.view.type);
          if (args.view.type === "dayGridWeek" && pendingEventClick) {
            handleEventClick(pendingEventClick);
            setPendingEventClick(null);
          }
        }}
      />
      <Modal
        isOpen={addEventModal}
        onClose={() => setAddEventModal(false)}
        title="Введите данные кандидата"
      >
        <FioForm
          slots={slots}
          slotsForSB={slotForSB}
          types={testingTypes}
          entrySubtype={entrySubtype}
          userRoles={user.roles}
          setShowAddSlotModal={setShowAddSlotModal}
          onSubmit={handleAddEvent}
          onCancel={() => setAddEventModal(false)}
          departments={departments}
        />
      </Modal>
      {calendarView === "dayGridWeek" && (
        <Modal
          isOpen={editEventModal}
          onClose={() => setEditEventModal(false)}
          title="Редактирование записи"
        >
          <FioForm
            isEdit={true}
            event={currentEvent ?? undefined}
            slots={slots}
            slotsForSB={slotForSB}
            types={testingTypes}
            entrySubtype={entrySubtype}
            userRoles={user.roles}
            setShowAddSlotModal={setShowAddSlotModal}
            onSubmit={handleEditEvent}
            onCancel={() => setEditEventModal(false)}
            departments={departments}
          />
        </Modal>
      )}
      <Modal
        isOpen={showAddSlotModal}
        onClose={() => setShowAddSlotModal(false)}
        title="Открыть скрытый слот"
      >
        <AddSlotForm
          currentClickDay={currentClickDay}
          setSelectedHrId={setSelectedHrId}
          specialists={hrSpecialists}
          onSubmit={handleSlotSubmit}
          onCancel={() => setShowAddSlotModal(false)}
        />
      </Modal>
      <Modal
        isOpen={closeEventModal}
        onClose={() => setCloseEventModal(false)}
        title="Оставьте комментарий"
      >
        <CloseEventForm
          onSubmit={handleCloseEvent}
          onCancel={() => setCloseEventModal(false)}
        />
      </Modal>
      {calendarView === "dayGridWeek" && viewEventModal && (
        <Modal
          isOpen={viewEventModal}
          onClose={() => setViewEventModal(false)}
          title="Детальная информация о записи"
        >
          <div>
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-semibold">{currentEvent!.title}</h3>
            </div>

            <div className="mb-2 flex flex-col gap-2 text-gray-600">
              <div className="flex items-center">
                <span className="mr-2">Время записи:</span>
                <span>{currentEvent!.slotDuration}</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">Дата записи:</span>
                <span>{getFormattedDate(currentEvent!.start)}</span>
              </div>
            </div>
            {isPrivileged && (
              <div>
                <div className="block text-sm font-medium text-gray-700 mb-1">
                  HR-специалист:
                </div>
                <input
                  type="text"
                  disabled={true}
                  className="w-full  text-gray-600 px-3  py-2 border rounded-md mb-1"
                  placeholder="нет данных"
                  value={currentEvent.hrFullName}
                />
              </div>
            )}

            {isPrivileged && (
              <div>
                <div className="block text-sm font-medium text-gray-700 mb-1">
                  Полиграфологист:
                </div>
                <input
                  type="text"
                  disabled={true}
                  className="w-full  text-gray-600 px-3  py-2 border rounded-md mb-1"
                  value={currentEvent.polygraphistFullName}
                />
              </div>
            )}
            {!!currentEvent.comment && (
              <div>
                <div className="block text-sm font-medium text-gray-700 mb-1">
                  Комментарий:
                </div>
                <textarea
                  className="w-full text-gray-600 px-3 py-2 border rounded-md min-h-28 max-h-96"
                  disabled={true}
                  rows={3}
                  value={currentEvent?.comment}
                />
              </div>
            )}
          </div>
          <div className="flex space-x-10 mt-4">
            <button
              onClick={() => {
                setEditEventModal(true);
                setViewEventModal(false);
              }}
              className="px-4 py-2 bg-green-800 text-white rounded hover:bg-green-700 transition-colors"
            >
              Редактировать
            </button>
            <button
              onClick={() => handleDeleteEvent(currentEvent!.id)}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-800 transition-colors"
            >
              Удалить
            </button>
            <button
              onClick={() => {
                setViewEventModal(false);
                setCloseEventModal(true);
              }}
              className="px-4 py-2 bg-neutral-500 text-white rounded hover:bg-neutral-600 transition-colors"
            >
              Закрыть запись
            </button>
          </div>
        </Modal>
      )}
      <Loader isLoading={isLoading} />
    </div>
  );
}
