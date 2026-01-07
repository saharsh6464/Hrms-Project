import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { getAttendanceLogsById } from "../services/attendanceService";

const AttendanceLogs = () => {
  const [attendanceLogs, setAttendanceLogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch attendance logs for the logged-in user
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const userData = sessionStorage.getItem("userData");
        let userId = null;
        if (userData) {
          try {
            const parsed = JSON.parse(userData);
            userId = parsed.employeeId || parsed.user?.id;
          } catch (e) {
            userId = null;
          }
        }
        if (!userId) {
          alert("User ID not found in session.");
          return;
        }
        const data = await getAttendanceLogsById(userId);
        setAttendanceLogs(data);
      } catch (error) {
        console.error("Error fetching attendance logs:", error);
        alert("Failed to fetch attendance logs.");
      }
    };
    fetchLogs();
  }, []);

  // Filter logs based on employee name
  const filteredLogs = useMemo(() => {
    return attendanceLogs.filter((log) =>
      log.employee?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, attendanceLogs]);

  return (
    <div className="text-white">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Attendance Logs</h2>
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-800 rounded-lg">
          <thead>
            <tr className="text-left border-b border-gray-600">
              <th className="px-4 py-2">Employee Name</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Check-In</th>
              <th className="px-4 py-2">Check-Out</th>
              <th className="px-4 py-2">Work Mode</th>
              <th className="px-4 py-2">Location</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-700">
                <td className="px-4 py-2">{log.employee?.name || "N/A"}</td>
                <td className="px-4 py-2">{log.date}</td>
                <td className="px-4 py-2">
                  {log.checkInTime ? new Date(log.checkInTime).toLocaleTimeString() : "—"}
                </td>
                <td className="px-4 py-2">
                  {log.checkOutTime ? new Date(log.checkOutTime).toLocaleTimeString() : "—"}
                </td>
                <td className="px-4 py-2">{log.workMode}</td>
                <td className="px-4 py-2">{log.location}</td>
                <td className="px-4 py-2">
                  <Link
                    to={`/attendance/${log.id}`}
                    className="text-indigo-400 hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {filteredLogs.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center px-4 py-6 text-gray-400">
                  No matching logs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceLogs;
