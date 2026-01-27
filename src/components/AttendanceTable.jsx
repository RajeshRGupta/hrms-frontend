export default function AttendanceTable({ records }) {
  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="text-left text-gray-500 border-b bg-gray-50">
          <th className="py-3">Employee</th>
          <th>Date</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {records.map((r, index) => (
          <tr
            key={index}
            className="border-b last:border-none hover:bg-gray-50 transition"
          >
            <td className="py-3">{r.employee_name || r.employee}</td>
            <td>{r.date}</td>
            <td>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  r.status === "Present"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {r.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
