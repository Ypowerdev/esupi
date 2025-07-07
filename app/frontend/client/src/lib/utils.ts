import { type ClassValue, clsx } from "clsx";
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
