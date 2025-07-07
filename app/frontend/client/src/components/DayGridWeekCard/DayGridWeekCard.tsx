// EventCard.tsx
import { useRef } from "react";
import { FaRegClock } from "react-icons/fa6";

interface IName {
  id: string;
  value: string;
}

interface EventCardProps {
  group: {
    time: string;
    names: IName[];
  };
}

export function DayGridWeekCard({ group }: EventCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div style={{ position: "relative", height: "auto", minHeight: "30px" }}>
      <div
        ref={ref}
        className="bg-[#1251191A] rounded-md px-3 py-2 shadow-sm w-[190px]"
      >
        <div className="pl-3 flex items-center gap-2 text-black font-semibold">
          <FaRegClock />
          {group.time.split("-")[0]}
        </div>
        <ul className="pl-6 text-black text-sm list-disc">
          {group.names.map((name) => (
            <li className="pt-1" key={name.id}>
              {name.value}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
