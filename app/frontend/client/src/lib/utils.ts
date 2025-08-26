import { CalendarEvent } from "@/shared/types/Calendar/Calendar";
import { type ClassValue, clsx } from "clsx";
import { format, formatISO } from "date-fns";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getFormattedTime(date: Date | null): string {
  if (!date) return "";

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${hours}:${minutes}`;
}

export function getFormattedDate(date: Date | null | undefined): string {
  if (!date) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatDateToDisplay(date: Date | string | null | undefined): string {
  if (!date) return "—"

  const d = new Date(date);

  if (isNaN(d.getTime())) return "—";

  return d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

export function getFormattedSlot(date: Date | null): string {
  const startTime = getFormattedTime(date);
  let endTime;
  switch (startTime) {
    case "09:00":
      endTime = "09:30";
      break;
    case "10:00":
      endTime = "10:30";
      break;
  }

  return `${startTime}-${endTime}`;
}

export function pluralizePeople(count: number): string {
  if (count % 10 === 1 && count % 100 !== 11) return `${count} человек`;
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) {
    return `${count} человека`;
  }

  return `${count} человек`;
}

export function groupByWeek(events: CalendarEvent[]) {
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

export function groupByMounth(events: CalendarEvent[]) {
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

export function getInitials(words: string): string {
  const parts = words.trim().split(/\s+/);
  return parts
    .map((word, index) => {
      if (index === 0) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
      return word.charAt(0).toUpperCase() + ".";
    })
    .join(" ");
}
export const formatDateOrDash = (date?: string | number | Date): string => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

export function getWeekEndSunday(date: Date): string {
  const d = new Date(date); // создаём копию, чтобы не мутировать оригинал
  const day = d.getDay(); // 0 — воскресенье, 6 — суббота
  d.setDate(d.getDate() - day); // отнимаем day, чтобы попасть в прошлое воскресенье
  return d.toISOString().split("T")[0];
}

export function getEventsCountByWeekForHr(events: any[], hrId: number) {
  const countByWeek: Record<string, number> = {};

  for (const event of events) {
    if (event.specialistId !== hrId) continue;

    const sundayStr = getWeekEndSunday(new Date(event.start));
    countByWeek[sundayStr] = (countByWeek[sundayStr] || 0) + 1;
  }

  return countByWeek;
}

export const normalizeDate = (d: string) => {
  if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d; 
  const [dd, mm, yyyy] = d.split(".");
  return `${yyyy}-${mm}-${dd}`;
};
