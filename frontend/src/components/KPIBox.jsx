import { Info } from "lucide-react";

export default function KPIBox({ title, value, color = "blue" }) {
  const colors = {
    blue: {
      bg: "bg-[#0F3F70]",
      border: "border-[#CFE8E3]",
    },
    green: {
      bg: "bg-[#14915D]",
      border: "border-[#CFE8E3]",
    },
    gray: {
      bg: "bg-[#8A8888]",
      border: "border-[#CFE8E3]",
    },
  };

  return (
    <div
      className={`
                rounded-2xl
                overflow-hidden
                border
                shadow-md
                ${colors[color].border}
            `}
    >
      {/* Header */}

      <div className="bg-white h-10 flex items-center justify-center">
        <span className="font-semibold text-2xl text-[#22355A]">{title}</span>
      </div>

      {/* Body */}

      <div
        className={`
                    relative
                    ${colors[color].bg}
                    h-28
                    flex
                    items-center
                    justify-center
                `}
      >
        <span className="text-6xl font-bold text-white">{value}</span>

        {/* <Info
          size={18}
          className="absolute right-2 bottom-2 text-white opacity-90"
        /> */}
      </div>
    </div>
  );
}
