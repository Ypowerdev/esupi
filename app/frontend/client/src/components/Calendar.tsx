// Calendar.tsx
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { CalendarApi, CalendarOptions } from "@fullcalendar/core";
import { CalendarEvent } from "@/types";
import { format, formatISO } from "date-fns";
import { pluralizePeople } from "@/lib/utils";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { EventCard } from "./EventCard";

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

    const { events, dateClick, eventClick, eventDrop } = props;
    console.log("events", events);
    function groupByTime(events: CalendarEvent[]) {
      const grouped = new Map<string, CalendarEvent[]>();
      events.forEach((e) => {
        console.log("e", e);
        const key = format(new Date(e.start), "yyyy-MM-dd");
        if (!grouped.has(key)) grouped.set(key, []);
        grouped.get(key)!.push(e);
      });
      return Array.from(grouped.entries()).map(([start, group], idx) => ({
        id: `${idx}`,
        title:
          currentView === "dayGridMonth"
            ? pluralizePeople(group.length)
            : group.map((item) => item.title).join(", "),
        start: new Date(start),
      }));
    }

    const visibleEvents =
      currentView === "dayGridMonth" ? groupByTime(events ?? []) : events;

    const renderEventContent = (arg: any, currentView: string) => {
      console.log("arg", arg);

      const group = arg.event;
      console.log("gr", group);
      if (!group) return null;

      return (
        <div
          className="relative bg-[rgb(178, 185, 179)] rounded-md px-4 py-1 text-sm text-black-900 flex items-center gap-2"
          style={{
            backgroundColor: "rgba(18, 81, 25, 0.1)",
            width: "190px",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "rgb(178, 185, 179)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "rgba(18, 81, 25, 0.1)")
          }
        >
          <div
            className="absolute left-0"
            style={{
              backgroundColor: "rgba(18, 81, 25, 1)",
              width: "4px",
              height: "27px",
              borderTopLeftRadius: "6px",
              borderBottomLeftRadius: "6px",
              borderTopRightRadius: "0px",
              borderBottomRightRadius: "0px",
              top: "0px",
            }}
          />
          <span className="font-semibold">{arg.timeText}</span>
          <span>{arg.event.title}</span>
        </div>
      );
    };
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
        validRange={{
          start: new Date(),
        }}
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
        eventContent={(arg) => renderEventContent(arg, currentView)}
        events={visibleEvents}
        dateClick={dateClick}
        eventClick={eventClick}
        eventDrop={eventDrop}
        // {...restProps}
      />
    );
  }
);
