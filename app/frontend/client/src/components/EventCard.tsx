// EventCard.tsx
import { useEffect, useRef } from "react";
import { FaRegClock } from "react-icons/fa6";

export function EventCard({
  group,
  index,
  date,
  setHeight,
}: {
  group: { time: string; names: { id: string; value: string }[] };
  index: number;
  date: string;
  setHeight?: (date: string, index: number, height: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  console.log("novref", ref.current?.offsetHeight);
  useEffect(() => {
    if (ref.current && setHeight) {
      setHeight(date, index, ref.current.offsetHeight);
    }
  }, [group.names.length]);

  return (
    <div
      ref={ref}
      className="absolute flex flex-col gap-1 bg-[#1251191A] rounded-md px-3 py-2 shadow-sm"
      style={{
        width: "190px",
        zIndex: 1,
      }}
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
  );
}
