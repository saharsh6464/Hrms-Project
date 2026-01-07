import React, { useState, useEffect } from "react";
import { getLeaveBalance } from "../../services/leave";

const ApplyLeaveForm = ({ onSubmit }) => {
  const [employeeId, setEmployeeId] = useState("");
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [leaveBalance, setLeaveBalance] = useState([]);

  // Fetch leave balance when employeeId changes
  useEffect(() => {
    if (employeeId) {
      const fetchBalance = async () => {
        try {
          const balance = await getLeaveBalance(employeeId);
          setLeaveBalance(balance);

          // Set default leaveType to first one from DB
          if (balance.length > 0) {
            setLeaveType(balance[0].leaveType);
          }
        } catch (error) {
          console.error("Error fetching leave balance:", error);
          setLeaveBalance([]);
        }
      };
      fetchBalance();
    } else {
      setLeaveBalance([]);
      setLeaveType("");
    }
  }, [employeeId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!employeeId || !startDate || !endDate || !reason || !leaveType) {
      alert("Please fill in all fields.");
      return;
    }

    const newRequest = {
      employee: { id: parseInt(employeeId) },
      leaveType,
      startDate,
      endDate,
      reason,
      status: "Pending",
    };

    onSubmit(newRequest);

    // Reset form
    setEmployeeId("");
    setStartDate("");
    setEndDate("");
    setReason("");
    setLeaveType("");
    setLeaveBalance([]);
  };

  return (
    <div className="text-white">
      <h3 className="text-2xl font-bold mb-6 text-center">Apply for Leave</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Employee ID */}
        <div>
          <label
            htmlFor="employeeId"
            className="block text-gray-300 text-sm font-bold mb-2"
          >
            Employee ID:
          </label>
          <input
            type="number"
            id="employeeId"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
            required
          />
        </div>

        {/* Show leave balance if available */}
        {leaveBalance.length > 0 && (
          <div className="bg-gray-700 p-3 rounded-lg text-sm">
            <h4 className="font-bold mb-2">Leave Balance:</h4>
            <ul className="list-disc ml-5">
              {leaveBalance.map((leave) => (
                <li key={leave.id}>
                  {leave.leaveType}: {leave.totalAllocated - leave.used} days remaining
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Leave Type - now dynamically fetched */}
        <div>
          <label
            htmlFor="leaveType"
            className="block text-gray-300 text-sm font-bold mb-2"
          >
            Leave Type:
          </label>
          <select
            id="leaveType"
            value={leaveType}
            onChange={(e) => setLeaveType(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 border-gray-600 text-gray-300"
            required
          >
            {leaveBalance.length > 0 ? (
              leaveBalance.map((leave) => (
                <option key={leave.id} value={leave.leaveType}>
                  {leave.leaveType}
                </option>
              ))
            ) : (
              <option value="">Select leave type</option>
            )}
          </select>
        </div>

        {/* Dates */}
        <div>
          <label
            htmlFor="startDate"
            className="block text-gray-300 text-sm font-bold mb-2"
          >
            Start Date:
          </label>
          <input
            type="date"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 border-gray-600 text-gray-300"
            required
          />
        </div>

        <div>
          <label
            htmlFor="endDate"
            className="block text-gray-300 text-sm font-bold mb-2"
          >
            End Date:
          </label>
          <input
            type="date"
            id="endDate"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 border-gray-600 text-gray-300"
            required
          />
        </div>

        {/* Reason */}
        <div>
          <label
            htmlFor="reason"
            className="block text-gray-300 text-sm font-bold mb-2"
          >
            Reason:
          </label>
          <textarea
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 border-gray-600 text-gray-300 h-24 resize-none"
            required
          ></textarea>
        </div>

        {/* Submit */}
        <div className="flex justify-end mt-6">
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplyLeaveForm;
