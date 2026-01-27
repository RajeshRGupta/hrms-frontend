import { Users } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-500">
      <Users size={48} className="mb-4 text-gray-400" />
      <h3 className="font-semibold">No employees found</h3>
      <p className="text-sm">
        Click “Add Employee” to create your first employee
      </p>
    </div>
  );
}
