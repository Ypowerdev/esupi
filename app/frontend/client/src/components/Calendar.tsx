// Calendar.tsx
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { CalendarOptions } from "@fullcalendar/core";
import { CalendarEvent } from "@/types";
import { formatISO } from "date-fns";

interface CustomCalendarProps extends Omit<CalendarOptions, "events"> {
  events?: CalendarEvent[];
}

function pluralizePeople(count: number): string {
  if (count % 10 === 1 && count % 100 !== 11) return `${count} человек`;
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) {
    return `${count} человека`;
  }

  return `${count} человек`;
}

export default function Calendar(props: CustomCalendarProps) {
  const { dayMaxEvents, events = [], ...restProps } = props;

  function groupByTime(events: CalendarEvent[]) {
    const grouped = new Map<string, CalendarEvent[]>();

    events.forEach((e) => {
      const key = formatISO(new Date(e.start));
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key)!.push(e);
    });

    return Array.from(grouped.entries()).map(([start, group], idx) => ({
      id: `group-${idx}`,
      title: pluralizePeople(group.length),
      start,
    }));
  }

  const groupedEvents = events.length > 0 ? groupByTime(events) : [];

  return (
    <FullCalendar
      plugins={[dayGridPlugin, interactionPlugin]}
      editable={true}
      initialView="dayGridMonth"
      dayMaxEvents={false}
      dayMaxEventRows={false}
      locale={"ru"}
      buttonText={{
        today: "сегодня",
        month: "месяц",
        week: "неделя",
        day: "день",
        list: "лист",
      }}
      {...restProps}
      events={groupedEvents}
    />
  );
}
