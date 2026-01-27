import { CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function EmployeeTable({ employees, onDelete }) {
    const navigate = useNavigate();
  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="text-left text-gray-500 border-b bg-gray-50">
          <th className="py-3">Employee ID</th>
          <th>Full Name</th>
          <th>Email</th>
          <th>Department</th>
          <th className="text-right">Action</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((e) => (
          <tr
            key={e.id}
            className="border-b last:border-none hover:bg-gray-50 transition"
          >
            <td className="py-3">{e.employee_id}</td>
            <td>{e.full_name}</td>
            <td>{e.email}</td>
            <td>{e.department}</td>
            <td className="text-right">
              <button
                onClick={() =>
                  navigate(`/employees/${e.employee_id}/attendance`)
                }
                className="text-blue-600 hover:underline mr-3"
              >
                View
              </button>
              <button
                onClick={() => onDelete(e.id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
