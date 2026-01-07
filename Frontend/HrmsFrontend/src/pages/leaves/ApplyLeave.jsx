import { useState } from "react";
import LeaveLayout from "./LeaveLayout";
import { postLeaveReq } from "../../services/LeaveRequest";

const ApplyLeave = () => {
  const [form, setForm] = useState({
    employeeId: "",
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.employeeId || !form.leaveType || !form.startDate || !form.endDate || !form.reason) {
      alert("Please fill in all fields.");
      return;
    }

    const requestData = {
      employee: { id: parseInt(form.employeeId, 10) },
      leaveType: form.leaveType,
      startDate: form.startDate,
      endDate: form.endDate,
      reason: form.reason,
      status: "Pending"
    };

    try {
      await postLeaveReq(requestData);
      alert("Leave request submitted!");
      setForm({
        employeeId: "",
        leaveType: "",
        startDate: "",
        endDate: "",
        reason: "",
      });
    } catch (error) {
      console.error("Error submitting leave request:", error);
      alert("Failed to submit leave request. Please try again.");
    }
  };

  return (
    <>
      <LeaveLayout />
      <div className="min-h-screen text-white p-6 flex justify-start items-start">
        <div className="max-w-2xl w-full bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700">
          <h2 className="text-3xl font-bold text-center mb-6 text-blue-400">
            Apply for Leave
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Employee ID */}
            <div>
              <label htmlFor="employeeId" className="block text-gray-300 text-sm font-medium mb-1">
                Employee ID
              </label>
              <input
                type="number"
                name="employeeId"
                id="employeeId"
                placeholder="e.g., 101"
                value={form.employeeId}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                required
              />
            </div>

            {/* Leave Type */}
            <div>
              <label htmlFor="leaveType" className="block text-gray-300 text-sm font-medium mb-1">
                Leave Type
              </label>
              <select
                name="leaveType"
                id="leaveType"
                value={form.leaveType}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                required
              >
                <option value="">Select Leave Type</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Vacation">Vacation Leave</option>
                <option value="Personal">Personal Leave</option>
                <option value="Casual">Casual Leave</option>
              </select>
            </div>

            {/* Start Date */}
            <div>
              <label htmlFor="startDate" className="block text-gray-300 text-sm font-medium mb-1">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                id="startDate"
                value={form.startDate}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                required
              />
            </div>

            {/* End Date */}
            <div>
              <label htmlFor="endDate" className="block text-gray-300 text-sm font-medium mb-1">
                End Date
              </label>
              <input
                type="date"
                name="endDate"
                id="endDate"
                value={form.endDate}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                required
              />
            </div>

            {/* Reason */}
            <div>
              <label htmlFor="reason" className="block text-gray-300 text-sm font-medium mb-1">
                Reason for Leave
              </label>
              <textarea
                name="reason"
                id="reason"
                placeholder="Briefly describe your reason for leave..."
                value={form.reason}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                rows={3}
                required
              ></textarea>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 transition-all duration-300 px-6 py-3 rounded-lg text-white text-lg font-bold shadow-md transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800"
            >
              Submit Leave Request
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ApplyLeave;
