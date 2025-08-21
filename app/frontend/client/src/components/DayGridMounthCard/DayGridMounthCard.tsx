export const DayGridMounthCard = ({ arg }: any) => {
  return (
    <div className="relative bg-[#1251191A] hover:bg-[rgba(178,185,179,1)] rounded-sm px-4 py-1 text-sm text-black-900 flex items-center fc-daygrid-event-harness min-w-min min-h-min">
      <div
        className="absolute left-0"
        style={{
          backgroundColor: "rgba(18, 81, 25, 1)",
          width: "4px",
          height: "100%",
          borderTopLeftRadius: "6px",
          borderBottomLeftRadius: "6px",
          borderTopRightRadius: "0px",
          borderBottomRightRadius: "0px",
          top: "0px",
        }}
      />
      <span className="font-semibold mr-1">{arg.timeText}</span>
      <span >{arg.event.title}</span>
    </div>
  );
};
