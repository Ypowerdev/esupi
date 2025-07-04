// Calendar.tsx
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { CalendarApi, CalendarOptions } from "@fullcalendar/core";
import { CalendarEvent } from "@/types";
import { formatISO } from "date-fns";
import { pluralizePeople } from "@/lib/utils";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";

interface CustomCalendarProps extends Omit<CalendarOptions, "events"> {
  events?: CalendarEvent[];
  dateClick?: CalendarOptions["dateClick"];
  eventClick?: CalendarOptions["eventClick"];
  eventDrop?: CalendarOptions["eventDrop"];
}

export const Calendar = forwardRef<CalendarApi, CustomCalendarProps>(
  (props, ref) => {
    const calendarRef = useRef<FullCalendar | null>(null);
    const [currentView, setCurrentView] = useState("dayGridMonth");

    useImperativeHandle(ref, () => calendarRef.current!.getApi(), []);

    const { events = [], dateClick, eventClick, eventDrop } = props;
    function groupByTime(events: CalendarEvent[]) {
      const grouped = new Map<string, CalendarEvent[]>();
      events.forEach((e) => {
        const key = formatISO(new Date(e.start));
        if (!grouped.has(key)) grouped.set(key, []);
        grouped.get(key)!.push(e);
      });
      return Array.from(grouped.entries()).map(([start, group], idx) => ({
        id: `${idx}`,
        title: pluralizePeople(group.length),
        start,
      }));
    }

    const visibleEvents =
      currentView === "dayGridMonth" ? groupByTime(events) : events;

    return (
      <FullCalendar
        headerToolbar={{
          right: "prev,next today",
          center: "title",
          left: currentView === "dayGridWeek" ? "dayGridMonth" : "",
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
        buttonText={{
          today: "сегодня",
          month: "месяц",
          week: "неделя",
          day: "день",
          list: "лист",
        }}
        events={visibleEvents}
        dateClick={dateClick}
        eventClick={eventClick}
        eventDrop={eventDrop}
        // {...restProps}
      />
    );
  }
);
