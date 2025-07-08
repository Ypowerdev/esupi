import { getInitials } from "@/lib/utils";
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
      className="bg-[#1251191A] pr-2"
      style={{
        width: "100%",
        display: "block",
        boxSizing: "border-box",
        position: "relative",
        borderRadius: "4px",
      }}
    >
      {/* Зелёная полоска слева */}
      <div
        className="absolute left-0 top-0 h-full"
        style={{
          backgroundColor: "rgba(18, 81, 25, 1)",
          width: "4px",
          borderTopLeftRadius: "6px",
          borderBottomLeftRadius: "6px",
        }}
      />

      {/* Контент карточки */}
      <div ref={ref} className="rounded-md px-3 py-2 shadow-sm">
        <div className="flex items-center gap-3 text-black font-semibold mb-2">
          <FaRegClock className="text-green-900" />
          {group.time.split("-")[0]}
        </div>
        <ul className="pl-6 text-black text-sm list-disc marker:text-green-800 list-insides">
          {group.names.map((name) => (
            <li
              key={name.id}
              onClick={() => handleClick(name.id)}
              className="leading-5 hover:text-green-800"
            >
              <span className="truncate inline-block w-full align-middle">
                {getInitials(name.value)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
