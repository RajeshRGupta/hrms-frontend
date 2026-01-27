import { useState } from "react";
import api from "../api/api";

export default function AttendanceForm({ employees }) {
  const [data, setData] = useState({
    employee: "",
    date: "",
    status: "Present",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("attendance/", data);
    alert("Attendance marked");
  };

  return (
    <form onSubmit={submit}>
      <h3>Mark Attendance</h3>

      <select
        onChange={(e) => setData({ ...data, employee: e.target.value })}
        required
      >
        <option value="">Select Employee</option>
        {employees.map((e) => (
          <option key={e.id} value={e.id}>
            {e.full_name}
          </option>
        ))}
      </select>

      <input
        type="date"
        required
        onChange={(e) => setData({ ...data, date: e.target.value })}
      />

      <select onChange={(e) => setData({ ...data, status: e.target.value })}>
        <option>Present</option>
        <option>Absent</option>
      </select>

      <button>Submit</button>
    </form>
  );
}
