import Calendar from "@/components/Calendar";
import { Modal } from "@/components/Modal";
import { FioForm } from "@/components/forms/FioForm";
import { CloseEventForm } from "@/components/forms/CloseEventForm";
import { DateClickArg } from "@fullcalendar/interaction";
import { EventClickArg } from "@fullcalendar/core";
import { useState } from "react";
import { FormData, CalendarEvent, CloseEventFormData } from "@/types";
import { getFormattedDate, getFormattedSlot } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { Redirect } from "wouter";

const slots = ['09:00-13:00', '10:00-14:00'];

export default function Home() {
  const { user } = useAuth();
  if (!user) {
      return <Redirect to="/" />
  }

  const [events, setEvents] = useState([] as CalendarEvent[]);

  const [addEventModal, setAddEventModal] = useState(false);
  const [viewEventModal, setViewEventModal] = useState(false);
  const [editEventModal, setEditEventModal] = useState(false);
  const [closeEventModal, setCloseEventModal] = useState(false);

  const [currentClickDay, setCurrentClickDay] = useState('');
  const [currentEvent, setCurrentEvent] = useState({} as CalendarEvent);

  const handleAddEvent = (data: FormData) => {
    setEvents(prev => [...prev, {
      id: String(events.length),
      title: `${data.lastName} ${data.firstName}`,
      start: new Date(`${currentClickDay}:${data.slotDuration.split('-')[0]}`),
      slotDuration: data.slotDuration
    }]);

    setAddEventModal(false);
  };

  const handleEditEvent = (data: FormData) => {
    setEditEventModal(false);

    const editedEvent = {
      id: currentEvent.id,
      title: `${data.lastName} ${data.firstName}`,
      start: new Date(`${currentClickDay}:${data.slotDuration.split('-')[0]}`),
      slotDuration: data.slotDuration
    };

    setEvents(prev => prev.map(event => event.id !== currentEvent.id ? event : editedEvent));
  }

  const handleDeleteEvent = (id: string) => {
    setEvents(prev => prev.filter(event => event.id !== id));

    setViewEventModal(false);
  }

  const handleSelectDay = (info: DateClickArg) => {
    setAddEventModal(true);
    setCurrentClickDay(info.dateStr);
  }


  const handleEventClick = (info: EventClickArg) => {
    setCurrentEvent({
      id: info.event.id,
      title: info.event.title,
      start: info.event.start ?? new Date(),
      slotDuration: getFormattedSlot(info.event.start)
    });

    setViewEventModal(true);
  }

  const handleCloseEvent = (data: CloseEventFormData) => {
    handleDeleteEvent(currentEvent.id);
    setCloseEventModal(false);
    console.log(data);
  }

  return (
    <>
      <Calendar
        dateClick={handleSelectDay}
        eventClick={handleEventClick}
        eventDrop={(eventDropInfo) => {
          setCurrentEvent({
            id: eventDropInfo.event.id,
            title: eventDropInfo.event.title,
            start: new Date(eventDropInfo.event.start ?? ""),
            slotDuration: getFormattedSlot(eventDropInfo.event.start)
          });

          setCurrentClickDay(getFormattedDate(eventDropInfo.event.start));

          setEditEventModal(true);
        }}
        droppable={true}
        events={events}
        dayMaxEvents={3}
        validRange={{
          start: new Date()
        }}
      />

      <Modal 
        isOpen={addEventModal} 
        onClose={() => setAddEventModal(false)}
        title="Введите данные кандидата"
      >
        <FioForm
          slots={slots} 
          onSubmit={handleAddEvent} 
          onCancel={() => setAddEventModal(false)} 
        />
      </Modal>

      <Modal 
        isOpen={editEventModal} 
        onClose={() => setEditEventModal(false)}
        title="Редактирование записи"
      >
        <FioForm 
          isEdit={true}
          event={currentEvent}
          slots={slots}
          onSubmit={handleEditEvent}
          onCancel={() => setEditEventModal(false)} 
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

      {viewEventModal && (
        <Modal 
          isOpen={viewEventModal} 
          onClose={() => setViewEventModal(false)}
          title="Детальная информация о записи"
        >
          <div className="border rounded-lg p-4 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-semibold">
                {currentEvent.title}
              </h3>
            </div>

            <div className="flex items-center text-gray-600 mb-1">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{getFormattedDate(currentEvent.start)}</span>
            </div>

            <div className="flex items-center text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{currentEvent.slotDuration}</span>
            </div>
          </div>

          <div className="flex space-x-1 mt-4">
              <button
                onClick={() => {
                  setEditEventModal(true);
                  setViewEventModal(false);
                }}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              >
                Редактировать
              </button>

              <button
                onClick={() => handleDeleteEvent(currentEvent.id)}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                Удалить
              </button>

              <button
                onClick={() => {
                  setViewEventModal(false);
                  setCloseEventModal(true);
                }}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              >
                Закрыть запись
              </button>
            </div>
        </Modal>
      )}
    </>
  );
}