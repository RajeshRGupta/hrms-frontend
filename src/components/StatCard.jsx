export default function StatCard({ title, value, Icon, color }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h2 className="text-2xl font-bold">{value}</h2>
      </div>
      <div className={`p-3 rounded-xl text-xl ${color}`}>
        <Icon size={22} className="text-gray-700" />
      </div>
    </div>
  );
}
