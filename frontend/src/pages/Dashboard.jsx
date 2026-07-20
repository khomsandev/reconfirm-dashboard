import { useEffect, useState } from "react";

import api from "../services/api";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import KPIBox from "../components/KPIBox";
import DateFilter from "../components/DateFilter";
import DashboardTable from "../components/DashboardTable";

export default function Dashboard() {

    // วันนี้
    const today = new Date();

    // สิ้นสุด = เมื่อวาน
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    // เริ่มต้น = ย้อนหลัง 7 วัน
    const startDefault = new Date();
    startDefault.setDate(today.getDate() - 7);

    const formatDate = (date) => {
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const dd = String(date.getDate()).padStart(2, "0");

        return `${yyyy}-${mm}-${dd}`;
    };

    const [loading, setLoading] = useState(false);

    const [startDate, setStartDate] = useState(
        formatDate(startDefault)
    );

    const [endDate, setEndDate] = useState(
        formatDate(yesterday)
    );

    const [summary, setSummary] = useState({
        total: 0,
        completed: 0,
        pending: 0,
    });

  const [tableData, setTableData] = useState([]);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const response = await api.get("/dashboard", {
        params: {
          start_date: startDate,
          end_date: endDate,
        },
      });

      setSummary(response.data.summary);

      setTableData(response.data.table);
    } catch (error) {
      console.error(error);

      alert("ไม่สามารถโหลดข้อมูลได้");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <Header
              startDate={startDate}
              endDate={endDate}
          />

          <div className="grid grid-cols-3 gap-6 mt-8">
            <KPIBox
              title="รายการ Reconfirm ทั้งหมด"
              value={summary.total}
              color="blue"
            />

            <KPIBox
              title="รายการที่ Confirms เรียบร้อยแล้ว"
              value={summary.completed}
              color="green"
            />

            <KPIBox
              title="รายการที่รอ Confirms"
              value={summary.pending}
              color="gray"
            />
          </div>

          <div className="mt-8">
            <DateFilter
              startDate={startDate}
              endDate={endDate}
              setStartDate={setStartDate}
              setEndDate={setEndDate}
              onSearch={loadDashboard}
            />
          </div>

          <div className="mt-8">
            {loading ? (
              <div
                className="bg-white rounded-xl p-10 text-center"
              >
                Loading...
              </div>
            ) : (
              <DashboardTable data={tableData} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
