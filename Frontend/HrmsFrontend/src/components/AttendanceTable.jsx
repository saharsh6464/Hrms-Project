// src/components/AttendanceTable.jsx
const data = [
  { name: "Leslie Watson", role: "Team Lead - Design", type: "Office", time: "09:27 AM", status: "On-Time" },
  { name: "Darlene Robertson", role: "Web Designer", type: "Office", time: "10:15 AM", status: "Late" },
  { name: "Jacob Jones", role: "Medical Assistant", type: "Remote", time: "10:24 AM", status: "Late" },
];

const AttendanceTable = () => {
  return (
    <div className="bg-gray-800 p-4 rounded-xl mt-6">
      <h2 className="text-lg font-semibold mb-4">Attendance Overview</h2>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-400 text-left border-b border-gray-700">
            <th className="pb-2">Employee</th>
            <th>Designation</th>
            <th>Type</th>
            <th>Check-in</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((emp, idx) => (
            <tr key={idx} className="border-b border-gray-700">
              <td className="py-2">{emp.name}</td>
              <td>{emp.role}</td>
              <td>{emp.type}</td>
              <td>{emp.time}</td>
              <td className={emp.status === "On-Time" ? "text-green-400" : "text-red-400"}>
                {emp.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;
