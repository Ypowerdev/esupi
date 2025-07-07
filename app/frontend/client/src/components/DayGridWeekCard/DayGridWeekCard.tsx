// EventCard.tsx
import { getInitials } from "@/lib/utils";
import { CalendarOptions, EventClickArg } from "@fullcalendar/core/index.js";
import { useRef } from "react";
import { FaRegClock } from "react-icons/fa6";

interface Name {
  id: string;
  value: string;
}

interface IEventCardProps {
  group: {
    time: string;
    names: Name[];
  };
  handleClick: (id: string) => void;
}

export function DayGridWeekCard({ group, handleClick }: IEventCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      className="absolute left-0 max-h-[100%]"
      style={{
        backgroundColor: "rgba(18, 81, 25, 1)",
        width: "4px",
        borderTopLeftRadius: "6px",
        borderBottomLeftRadius: "6px",
        borderTopRightRadius: "0px",
        borderBottomRightRadius: "0px",
        top: "0px",
        position: "relative",
      }}
    >
      <div style={{ height: "auto", minHeight: "30px" }}>
        <div
          ref={ref}
          className="bg-[#1251191A] rounded-md px-3 py-2 shadow-sm w-[190px]"
        >
          <div className="pl-3 flex items-center gap-2 text-black font-semibold">
            <FaRegClock />
            {group.time.split("-")[0]}
          </div>
          <ul className="pl-6 text-black text-sm list-disc marker:text-green-800">
            {group.names.map((name) => (
              <li
                className="pt-1 marker:hover:text-green-700 hover:text-green-800"
                key={name.id}
                onClick={() => handleClick(name.id)}
              >
                {getInitials(name.value)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
