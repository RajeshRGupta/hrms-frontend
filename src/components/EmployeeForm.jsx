import { useState } from "react";
import api from "../api/api";

export default function EmployeeForm({ refresh,close, setLoading }) {
  const [form, setForm] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("employees/", form);
    setLoading(true);
    setForm({ employee_id: "", full_name: "", email: "", department: "" });
    refresh();
    close();
  };

 return (
   <form onSubmit={submit} className="space-y-4">
     <input
       className="w-full border rounded-lg p-2"
       placeholder="Employee ID"
       required
       value={form.employee_id}
       onChange={(e) => setForm({ ...form, employee_id: e.target.value })}
     />

     <input
       className="w-full border rounded-lg p-2"
       placeholder="Full Name"
       required
       value={form.full_name}
       onChange={(e) => setForm({ ...form, full_name: e.target.value })}
     />

     <input
       type="email"
       className="w-full border rounded-lg p-2"
       placeholder="Email"
       required
       value={form.email}
       onChange={(e) => setForm({ ...form, email: e.target.value })}
     />

     <input
       className="w-full border rounded-lg p-2"
       placeholder="Department"
       required
       value={form.department}
       onChange={(e) => setForm({ ...form, department: e.target.value })}
     />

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
