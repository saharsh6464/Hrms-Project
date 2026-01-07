import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./datepicker-dark.css"; // custom dark theme overrides
import { CreateEmployeeOff } from "../services/employeeService";

export default function AddEmployeeOffDaysForm() {
  const navigate = useNavigate();

  // Correctly initialize employeeId from sessionStorage
  const [employeeId, setEmployeeId] = useState(() => {
    const userData = sessionStorage.getItem("userData");
    if (userData) {
      try {
        const parsed = JSON.parse(userData);
        // Assuming your user data has an employeeId field
        return parsed.employeeId;
      } catch (e) {
        console.error("Failed to parse user data from sessionStorage:", e);
        return null;
      }
    }
    return null;
  });

  const [dates, setDates] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDateSelect = (date) => {
    if (!date) return;
    const formatted = date.toISOString().split("T")[0]; // YYYY-MM-DD
    if (!dates.includes(formatted)) {
      setDates([...dates, formatted].sort());
    }
  };

  const removeDate = (dateToRemove) => {
    setDates(dates.filter((d) => d !== dateToRemove));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!employeeId) {
      setError("Employee ID not found. Please log in again.");
      return;
    }
    if (dates.length === 0) {
      setError("Please select at least one date.");
      return;
    }

    setError("");
    setLoading(true);

    // This is the correct payload structure for a batch request
    const payload = dates.map((date) => ({
      employee: {
        id: employeeId,
      },
      date: date,
    }));

    try {
      // Call the service function to save the data
      console.log(payload);
      const response = await CreateEmployeeOff(payload);
      console.log("Response from server:", response);

      // On successful save, navigate back to the main off-days view
      navigate("/employee-off");
    } catch (apiError) {
      console.error("API EmployeeOff Create Error:", apiError);
      const errorMessage =
        apiError.response?.data?.message ||
        "Failed to save off days. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => navigate("/off-days");

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">Add Employee Off Days</h2>

      <form onSubmit={handleSave} className="bg-gray-800 p-6 rounded-lg shadow">
        {/* Employee ID from sessionStorage */}
        <div className="mb-4">
          <label className="block text-sm mb-1" htmlFor="employeeId">
            Employee ID
          </label>
          <input
            id="employeeId"
            type="text"
            value={employeeId || ""}
            onChange={(e) => setEmployeeId(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 rounded text-white focus:outline-none"
          />
        </div>

        {/* Dark Date Picker */}
        <div className="mb-4">
          <label className="block text-sm mb-1" htmlFor="dates">
            Select Off Days
          </label>
          <DatePicker
            id="dates"
            selected={null}
            onChange={handleDateSelect}
            inline
            minDate={new Date()}
            calendarClassName="dark-calendar"
          />
          {error && <p className="text-red-500 mt-1 text-sm">{error}</p>}
        </div>

        {/* Selected Dates as Tags */}
        {dates.length > 0 && (
          <div className="mb-4">
            <label className="block text-sm mb-1">Selected Dates</label>
            <div className="flex overflow-x-auto gap-2 bg-gray-700 p-2 rounded scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
              {dates.map((date, index) => (
                <span
                  key={index}
                  className="bg-gray-600 px-3 py-1 rounded text-sm flex items-center gap-2 whitespace-nowrap"
                >
                  {date}
                  <button
                    type="button"
                    onClick={() => removeDate(date)}
                    className="text-red-400 hover:text-red-600"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading || dates.length === 0}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Off Days"}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
