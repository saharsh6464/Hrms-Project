import { useEffect, useState } from "react";
import LeaveLayout from "./LeaveLayout";
import { getLeaveBalance } from "../../services/leave";

const LeaveBalance = () => {
  const [balances, setBalances] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    const Callapi = async () => {
      try {
        const response = await getLeaveBalance(userId);
        console.log("My component data :", response);
        // If response is an object, wrap it in an array for mapping
        setBalances(Array.isArray(response) ? response : [response]);
      } catch (e) {
        console.error("Error fetching leave balance");
        setBalances([]);
      } finally {
        setLoading(false);
      }
    };
    Callapi();
  }, []);

  if (loading) {
    return (
      <LeaveLayout>
        <div className="text-white p-4 text-center">
          Loading leave balances...
        </div>
      </LeaveLayout>
    );
  }

  return (
    <LeaveLayout>
      <h2 className="text-2xl font-bold mb-4">Leave Balances</h2>
      <table className="min-w-full bg-gray-800 rounded-lg overflow-hidden">
        <thead>
          <tr className="text-left border-b border-gray-700">
            <th className="px-4 py-2">Employee ID</th>
            <th className="px-4 py-2">Leave Type</th>
            <th className="px-4 py-2">Allocated</th>
            <th className="px-4 py-2">Used</th>
            <th className="px-4 py-2">Remaining</th>
          </tr>
        </thead>
        <tbody>
          {balances.length > 0 ? (
            balances.map((leave) => (
              <tr
                key={leave.id}
                className="border-b border-gray-700 hover:bg-gray-700"
              >
                <td className="px-4 py-2">{leave.employee?.id}</td>
                <td className="px-4 py-2">{leave.leaveType}</td>
                <td className="px-4 py-2">{leave.totalAllocated}</td>
                <td className="px-4 py-2">{leave.used}</td>
                <td className="px-4 py-2">{leave.remaining}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center py-4 text-gray-400">
                No leave balance data found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </LeaveLayout>
  );
};

export default LeaveBalance;
