export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-500">
      <div className="text-5xl mb-4">👥</div>
      <h3 className="font-semibold">No employees found</h3>
      <p className="text-sm">
        Click “Add Employee” to create your first employee
      </p>
    </div>
  );
}
