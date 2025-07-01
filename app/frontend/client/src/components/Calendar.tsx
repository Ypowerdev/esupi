// Calendar.tsx
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { CalendarOptions } from "@fullcalendar/core";
import { CalendarEvent } from "@/types";
import { formatISO } from "date-fns";
import { pluralizePeople } from "@/lib/utils";

interface CustomCalendarProps extends Omit<CalendarOptions, "events"> {
  events?: CalendarEvent[];
}

export default function Calendar(props: CustomCalendarProps) {
  console.log("props", props);
  const { dayMaxEvents, events = [], ...restProps } = props;

  console.log(events);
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
