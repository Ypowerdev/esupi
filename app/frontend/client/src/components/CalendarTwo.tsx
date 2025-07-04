// Calendar.tsx
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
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
import { FaRegClock } from "react-icons/fa6";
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

    const [heights, setHeights] = useState<number[]>([]);

    const setHeightAtIndex = (index: number, height: number) => {
      setHeights((prev) => {
        const copy = [...prev];
        copy[index] = height;
        return copy;
      });
    };

    const [currentView, setCurrentView] = useState("dayGridMonth");

    useImperativeHandle(ref, () => calendarRef.current!.getApi(), []);

    const { events = [], dateClick, eventClick, eventDrop } = props;
    console.log(props);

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
          timeRange: string;
          people: { id: string; title: string }[];
        }
      >();

      for (const event of events) {
        const date = format(new Date(event.start), "yyyy-MM-dd");
        const startTime = format(new Date(event.start), "HH:mm");
        const endTime = format(new Date(event.end), "HH:mm");
        const timeRange = `${startTime}-${endTime}`;
        const key = `${date}-${timeRange}`;

        if (!grouped.has(key)) {
          grouped.set(key, { date, timeRange, people: [] });
        }

        grouped.get(key)!.people.push({ id: event.id, title: event.title });
      }

      return Array.from(grouped.values()).map(
        ({ date, timeRange, people }, idx) => ({
          id: `event-${date}-${timeRange}`,
          start: `${date}T${timeRange.split("-")[0]}:00`,
          end: `${date}T${timeRange.split("-")[1]}:00`,
          title: people.map((p) => p.title).join(", "),
          extendedProps: {
            index: idx,
            groups: [
              {
                id: `group-${idx}`,
                time: timeRange,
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
      if (currentView === "dayGridWeek") {
        const group = arg.event.extendedProps.groups?.[0];
        const index = arg.event.extendedProps.index || 0;
        if (!group) return null;

        const spacing = -28;
        const topOffset = heights
          .slice(0, index)
          .reduce((sum, h) => sum + (h ?? 0) + spacing, 0);
        console.log("top", topOffset);
        return (
          <div style={{ position: "relative", top: `${topOffset}px` }}>
            <EventCard group={group} />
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
        eventDisplay="list-item"
        buttonText={{
          today: "сегодня",
          month: "месяц",
          week: "неделя",
          day: "день",
          list: "лист",
        }}
        slotEventOverlap={false}
        eventOverlap={false}
        eventContent={(arg) => renderEventContent(arg, currentView)}
        events={visibleEvents}
        dateClick={dateClick}
        eventClick={eventClick}
        eventDrop={eventDrop}
        {...events}
      />
    );
  }
);
