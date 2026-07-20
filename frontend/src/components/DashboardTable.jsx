import React from "react";

export default function DashboardTable({ data }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <table className="w-full">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3">วันที่</th>

            <th className="p-3">Total</th>

            <th className="p-3">Completed</th>

            <th className="p-3">Pending</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center p-10 text-gray-500">
                ไม่พบข้อมูล
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="p-3 text-center">{row.create_day}</td>

                <td className="p-3 text-center">{row.total}</td>

                <td className="p-3 text-center">{row.completed}</td>

                <td className="p-3 text-center">{row.pending}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
