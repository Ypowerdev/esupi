// Calendar.tsx
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { CalendarApi, CalendarOptions } from "@fullcalendar/core";
import { CalendarEvent } from "@/types";
import { format, formatISO } from "date-fns";
import { pluralizePeople } from "@/lib/utils";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { EventCard } from "./EventCard";
import { EventCardThree } from "./EventCardThree";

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
    console.log("events", events);

    function groupByMounth(events: CalendarEvent[]) {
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

    function groupByWeek(events: CalendarEvent[]) {
      const grouped = new Map<
        string,
        {
          date: string;
          time: string;
          people: { id: string; title: string }[];
        }
      >();

      for (const event of events) {
        const date = format(new Date(event.start), "yyyy-MM-dd");
        const startTime = format(new Date(event.start), "HH:mm");
        const key = `${date}-${startTime}`; // 👈 только стартовое время

        if (!grouped.has(key)) {
          grouped.set(key, { date, time: startTime, people: [] });
        }

        grouped.get(key)!.people.push({ id: event.id, title: event.title });
      }

      return Array.from(grouped.values()).map(
        ({ date, time, people }, idx) => ({
          id: `event-${date}-${time}`,
          start: `${date}T${time}:00`,
          end: `${date}T${time}:30`, // фиксированная длительность (30 мин)
          title: people.map((p) => p.title).join(", "),
          extendedProps: {
            index: idx,
            groups: [
              {
                id: `group-${idx}`,
                time, // теперь просто "09:00"
                names: people.map((person) => ({
                  id: person.id,
                  value: person.title,
                })),
              },
            ],
          },
        })
      );
    }

    const renderEventContent = (arg: any, currentView: string) => {
      console.log("arg", arg);
      if (currentView === "timeGridWeek") {
        const group = arg.event.extendedProps.groups?.[0];
        if (!group) return null;

        return (
          <div className="w-[190px]">
            <EventCardThree group={group} />
          </div>
        );
      }

      // Для dayGridMonth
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
    function isOverlapping(
      dropInfo: any,
      draggedEvent: any,
      calendarApi: any
    ): boolean {
      const dropStart = dropInfo.start;
      const dropEnd = dropInfo.end;

      // Получаем все события, кроме перетаскиваемого
      const existingEvents = calendarApi
        .getEvents()
        .filter((ev: any) => ev.id !== draggedEvent.id);

      // Проверка на пересечение
      for (let ev of existingEvents) {
        const evStart = ev.start;
        const evEnd = ev.end;

        if (
          dropStart < evEnd &&
          dropEnd > evStart // пересечение по времени
        ) {
          return true; // найдено пересекающееся событие
        }
      }

      return false; // пересечений нет
    }

    const visibleEvents =
      currentView === "dayGridMonth"
        ? groupByMounth(events)
        : currentView === "timeGridWeek"
        ? groupByWeek(events)
        : events;

    return (
      <FullCalendar
        headerToolbar={{
          right: "prev,next today",
          center: "title",
          left: currentView === "timeGridWeek" ? "dayGridMonth" : "",
        }}
        datesSet={(arg) => setCurrentView(arg.view.type)}
        ref={calendarRef}
        plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin]}
        initialView="timeGridWeek"
        editable
        locale="ru"
        eventMaxStack={Infinity}
        slotDuration="00:16:00"
        slotLabelInterval="01:00"
        slotMinTime="09:00:00"
        slotMaxTime="18:00:00"
        firstDay={1}
        eventAllow={(dropInfo, draggedEvent) => {
          return !isOverlapping(
            dropInfo,
            draggedEvent,
            calendarRef.current!.getApi()
          );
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
        contentHeight="auto"
        dayMaxEvents={false}
        allDaySlot={false}
        slotEventOverlap={false}
        eventOverlap={false}
        expandRows={true}
        eventContent={(arg) => renderEventContent(arg, currentView)}
        events={visibleEvents}
        dateClick={dateClick}
        eventClick={eventClick}
        eventDrop={eventDrop}

        // {...events}
      />
    );
  }
);
