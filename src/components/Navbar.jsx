import { useNavigate } from "react-router-dom";
import { Building2 } from "lucide-react";

export default function Navbar({ active }) {
  const navigate = useNavigate();

  const tabStyle = (name) =>
    `px-4 py-2 rounded-xl flex items-center gap-2 ${
      active === name
        ? "bg-blue-100 text-blue-600"
        : "text-gray-500 hover:bg-gray-100"
    }`;

  return (
    <div className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <Building2 size={24} className="text-blue-600" />
          <h1 className="font-bold text-lg text-gray-800">HRMS Lite</h1>
        </div>

        <div className="flex gap-2">
          <button
            className={tabStyle("dashboard")}
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>
          <button
            className={tabStyle("employees")}
            onClick={() => navigate("/employees")}
          >
            Employees
          </button>
          <button
            className={tabStyle("attendance")}
            onClick={() => navigate("/attendance")}
          >
            Attendance
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm bg-gray-100 px-3 py-1 rounded-full">
        <span className="h-2 w-2 bg-green-500 rounded-full"></span>
        Admin Mode
      </div>
    </div>
  );
}
