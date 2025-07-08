export const DayGridMounthCard = ({ arg }: any) => {
  return (
    <div
      className="relative bg-[rgb(178, 185, 179)] max-w-[100%] rounded-sm px-4 py-1 text-sm text-black-900 flex items-center gap-2"
      style={{
        backgroundColor: "rgba(18, 81, 25, 0.1)",
        width: "100%",
        display: "block",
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
      <span className="ml-5">{arg.event.title}</span>
    </div>
  );
};
