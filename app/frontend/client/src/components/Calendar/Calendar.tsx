import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { CalendarApi, CalendarOptions } from "@fullcalendar/core";
import { groupByMounth, groupByWeek } from "@/lib/utils";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { CalendarEvent } from "@/shared/types/Calendar/Calendar";
import { DayGridWeekCard } from "../DayGridWeekCard/DayGridWeekCard";
import { DayGridMounthCard } from "../DayGridMounthCard/DayGridMounthCard";
import { useAppSelector } from "@/hooks/hooks";

interface CustomCalendarProps extends Omit<CalendarOptions, "events"> {
  events?: CalendarEvent[];
  dateClick?: CalendarOptions["dateClick"];
  eventClick?: CalendarOptions["eventClick"];
  eventDrop?: CalendarOptions["eventDrop"];
  handleClick: (id: string) => void;
}

export const Calendar = forwardRef<CalendarApi, CustomCalendarProps>(
  (props, ref) => {
    const calendarRef = useRef<FullCalendar | null>(null);
    const [currentView, setCurrentView] = useState("dayGridMonth");

    const {
      events = [],
      dateClick,
      eventClick,
      eventDrop,
      handleClick,
    } = props;

    useImperativeHandle(ref, () => calendarRef.current!.getApi(), []);

    const renderEventContent = (
      arg: any,
      currentView: string,
      handleClick: (id: string) => void
    ) => {
      if (currentView === "dayGridWeek") {
        const group = arg.event.extendedProps.groups?.[0];
        if (!group) return null;

        return <DayGridWeekCard group={group} handleClick={handleClick} />;
      }

      // Для dayGridMonth
      return <DayGridMounthCard arg={arg} />;
    };

    const visibleEvents =
      currentView === "dayGridMonth"
        ? groupByMounth(events)
        : currentView === "dayGridWeek"
        ? groupByWeek(events)
        : events;

    return (
      <FullCalendar
        headerToolbar={{
          right: "prev,next today",
          center: currentView === "dayGridWeek" ? "title" : "",
          left: currentView === "dayGridWeek" ? "dayGridMonth" : "title",
        }}
        datesSet={(arg) => setCurrentView(arg.view.type)}
        ref={calendarRef}
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        editable
        locale="ru"
        dayMaxEvents={false}
        firstDay={1}
        eventTimeFormat={{
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }}
        dayHeaderFormat={{ weekday: "long" }}
        dayCellContent={(arg) => {
          const day = arg.date.getDate();

          return <div className="pr-1 pt-1 text-[16px] font-normal">{day}</div>;
        }}
        buttonText={{
          today: "сегодня",
          month: "месяц",
          week: "неделя",
          day: "день",
          list: "лист",
        }}
        eventOverlap={false}
        eventContent={(arg) =>
          renderEventContent(arg, currentView, handleClick)
        }
        events={visibleEvents}
        dateClick={dateClick}
        eventClick={eventClick}
        eventDrop={eventDrop}
        droppable={true}
        showNonCurrentDates={false}
        fixedWeekCount={false}
        // weekends={false}
        // запрещает отображение и взаимодействие с прошлыми датами
        // validRange={{
        //   start: new Date(),
        // }}

        // {...events}
      />
    );
  }
);
