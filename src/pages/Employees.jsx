import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import Modal from "../components/Modal";
import EmployeeForm from "../components/EmployeeForm";
import EmptyState from "../components/EmptyState";
import EmployeeTable from "../components/EmployeeTable";


export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [open, setOpen] = useState(false);

  const loadEmployees = async () => {
    const res = await api.get("employees/");
    setEmployees(res.data);
  };

  const deleteEmployee = async (id) => {
    await api.delete(`employees/${id}/`);
    loadEmployees();
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <>
      <Navbar active="employees" />

      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-xl font-semibold">Employees</h1>
            <p className="text-sm text-gray-500">
              Manage your organization employees
            </p>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
          >
            + Add Employee
          </button>
        </div>

        {/* Card */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          {employees.length === 0 ? (
            <EmptyState />
          ) : (
            <EmployeeTable employees={employees} onDelete={deleteEmployee} />
          )}
        </div>
      </div>

      {open && (
        <Modal title="Add Employee" onClose={() => setOpen(false)}>
          <EmployeeForm refresh={loadEmployees} close={() => setOpen(false)} />
        </Modal>
      )}
    </>
  );
}
