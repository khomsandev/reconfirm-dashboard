import React from "react";

export default function DateFilter({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
  onSearch,
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <div className="flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-sm mb-2">วันที่เริ่มต้น</label>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">วันที่สิ้นสุด</label>

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border rounded px-3 py-2"
          />
        </div>

        <button
          onClick={onSearch}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded"
        >
          ค้นหา
        </button>
      </div>
    </div>
  );
}
