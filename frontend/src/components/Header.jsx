import React from "react";

export default function Header({ startDate, endDate }) {
  const formatThaiDate = (dateString) => {
    if (!dateString) return "-";

    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear() + 543;

    return `${day}/${month}/${year}`;
  };

  return (
    <div>
      <h1 className="text-4xl font-bold">Reconfirm-IT Dashboard</h1>

      <p className="mt-2 text-gray-500">
        วันที่{" "}
        <span className="font-bold text-black">
          {formatThaiDate(startDate)}
        </span>{" "}
        ถึง วันที่{" "}
        <span className="font-bold text-black">{formatThaiDate(endDate)}</span>
      </p>
    </div>
  );
}
