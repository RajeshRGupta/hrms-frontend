import { useState } from "react";
import api from "../api/api";

export default function AttendanceForm({ employees, close, refresh, setLoading }) {
  const [data, setData] = useState({
    employee: "",
    date: "",
    status: "Present",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("attendance/", data);
    alert("Attendance marked");
    setLoading(true);
    refresh();
    close();
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <select
        required
        className="w-full border rounded-lg p-2"
        onChange={(e) => setData({ ...data, employee: e.target.value })}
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
        className="w-full border rounded-lg p-2"
        onChange={(e) => setData({ ...data, date: e.target.value })}
      />

      <select
        className="w-full border rounded-lg p-2"
        onChange={(e) => setData({ ...data, status: e.target.value })}
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={close}
          className="px-4 py-2 rounded-lg border"
        >
          Cancel
        </button>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Save
        </button>
      </div>
    </form>
  );
}
