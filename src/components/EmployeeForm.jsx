import { useState } from "react";
import api from "../api/api";

export default function EmployeeForm({ refresh }) {
  const [form, setForm] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("employees/", form);
    setForm({ employee_id: "", full_name: "", email: "", department: "" });
    refresh();
  };

  return (
    <form onSubmit={submit}>
      <h3>Add Employee</h3>
      {Object.keys(form).map((key) => (
        <input
          key={key}
          placeholder={key.replace("_", " ")}
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          required
        />
      ))}
      <button>Add</button>
    </form>
  );
}
