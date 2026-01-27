import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const [employees, setEmployees] = useState(0);
  const [present, setPresent] = useState(0);
  const [absent, setAbsent] = useState(0);

  const loadStats = async () => {
    const empRes = await api.get("employees/");
    setEmployees(empRes.data.length);

    // OPTIONAL SIMPLE LOGIC
    const attRes = await api.get("attendance/");
    const today = new Date().toISOString().split("T")[0];

    const todayRecords = attRes.data.filter((r) => r.date === today);

    setPresent(todayRecords.filter((r) => r.status === "Present").length);
    setAbsent(todayRecords.filter((r) => r.status === "Absent").length);
  };

  useEffect(() => {
    loadStats();
  }, []);

  const notMarked = employees - (present + absent);

  return (
    <>
      <Navbar active="dashboard" />

      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <p className="text-sm text-gray-500">Overview of your HR system</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Employees"
            value={employees}
            icon="👥"
            color="bg-blue-100"
          />
          <StatCard
            title="Present Today"
            value={present}
            icon="✅"
            color="bg-green-100"
          />
          <StatCard
            title="Absent Today"
            value={absent}
            icon="❌"
            color="bg-red-100"
          />
          <StatCard
            title="Not Marked"
            value={notMarked < 0 ? 0 : notMarked}
            icon="⏰"
            color="bg-yellow-100"
          />
        </div>
      </div>
    </>
  );
}
