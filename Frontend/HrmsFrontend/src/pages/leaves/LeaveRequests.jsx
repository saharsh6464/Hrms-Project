import { useState, useEffect } from "react";
import LeaveLayout from "./LeaveLayout";
import {
  getLeaveReq,
  approveLeaveRequest,
  rejectLeaveRequest,
} from "../../services/LeaveRequest";

const LeaveRequests = () => {
  const [requests, setRequests] = useState([]);

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  useEffect(() => {
    const getreqs = async () => {
      try {
        const response = await getLeaveReq();
        const mapped = response.map((item) => ({
          id: item.id,
          employee_id: item.employee?.id || "N/A",
          leave_type: item.leaveType || "N/A",
          start_date: formatDate(item.startDate),
          end_date: formatDate(item.endDate),
          reason: item.reason || "N/A",
          status: item.status || "Pending",
          approved_by: item.approvedBy?.id || null,
        }));
        setRequests(mapped);
      } catch (err) {
        console.error("Error fetching leave requests:", err);
      }
    };
    getreqs();
  }, []);

  const handleAccept = async (id) => {
    const userDataStr = sessionStorage.getItem("userData");
    if (!userDataStr) return false;

    let success = true;
    try {
      const userData = JSON.parse(userDataStr);
      await approveLeaveRequest(id, userData.employeeId);
      setRequests((prev) =>
        prev.map((req) =>
          req.id === id
            ? { ...req, status: "Approved", approved_by: userData.employeeId }
            : req
        )
      );
    } catch (err) {
      console.error("Error approving request:", err);
      success = false;
    }
    return success;
  };

  const handleReject = async (id) => {
    const userDataStr = sessionStorage.getItem("userData");
    if (!userDataStr) return false;

    let success = true;
    try {
      const userData = JSON.parse(userDataStr);
      await rejectLeaveRequest(id, userData.employeeId);
      setRequests((prev) =>
        prev.map((req) =>
          req.id === id
            ? { ...req, status: "Rejected", approved_by: userData.employeeId }
            : req
        )
      );
    } catch (err) {
      console.error("Error rejecting request:", err);
      success = false;
    }
    return success;
  };

  return (
    <LeaveLayout>
      <h2 className="text-2xl font-bold mb-4 text-white">
        Employee Leave Requests
      </h2>

      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead>
            <tr className="text-left border-b border-gray-700">
              <th className="px-4 py-2 text-gray-300">Employee ID</th>
              <th className="px-4 py-2 text-gray-300">Type</th>
              <th className="px-4 py-2 text-gray-300">From</th>
              <th className="px-4 py-2 text-gray-300">To</th>
              <th className="px-4 py-2 text-gray-300">Reason</th>
              <th className="px-4 py-2 text-gray-300">Status</th>
              <th className="px-4 py-2 text-gray-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr
                key={req.id}
                className="border-b border-gray-700 hover:bg-gray-700"
              >
                <td className="px-4 py-2 text-sm text-gray-300">
                  {req.employee_id}
                </td>
                <td className="px-4 py-2 text-sm text-gray-300">
                  {req.leave_type}
                </td>
                <td className="px-4 py-2 text-sm text-gray-300">
                  {req.start_date}
                </td>
                <td className="px-4 py-2 text-sm text-gray-300">
                  {req.end_date}
                </td>
                <td className="px-4 py-2 text-sm text-gray-300">
                  {req.reason}
                </td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      req.status === "Approved"
                        ? "bg-green-100 text-green-800"
                        : req.status === "Rejected"
                        ? "bg-red-100 text-red-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {req.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-sm font-medium">
                  {req.status.toLowerCase() === "pending" ? (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleAccept(req.id)}
                        className="bg-green-600 hover:bg-green-700 text-white font-bold py-1 px-3 rounded"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleReject(req.id)}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-3 rounded"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span className="text-gray-500">Action Taken</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </LeaveLayout>
  );
};

export default LeaveRequests;
