import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import Modal from "../components/Modal";
import AttendanceForm from "../components/AttendanceForm";
import EmptyState from "../components/EmptyState";
import AttendanceTable from "../components/AttendanceTable";
import Loader from "../components/Loader";
import { useParams } from "react-router-dom";

export default function Attendance() {
    const { id } = useParams();
  const [records, setRecords] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadEmployees = async () => {
    const res = await api.get("employees/");
    setEmployees(res.data);
  };

  const loadAttendance = async () => {
    // Simple approach: show all attendance (optional improvement later)
    const res = await api.get(`attendance/${id ? `${id}` : ""}`);
    setRecords(res.data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadEmployees();
    loadAttendance();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar active="attendance" />
        <Loader />
      </>
    );
  }

  return (
    <>
      <Navbar active="attendance" />

      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-xl font-semibold">Attendance</h1>
            <p className="text-sm text-gray-500">
              Track daily employee attendance
            </p>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
          >
            + Mark Attendance
          </button>
        </div>

        {/* Card */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          {records.length === 0 ? (
            <EmptyState />
          ) : (
            <AttendanceTable records={records} />
          )}
        </div>
      </div>

      {open && (
        <Modal title="Mark Attendance" onClose={() => setOpen(false)}>
          <AttendanceForm
            setLoading={setLoading}
            employees={employees}
            refresh={loadAttendance}
            close={() => setOpen(false)}
          />
        </Modal>
      )}
    </>
  );
}
