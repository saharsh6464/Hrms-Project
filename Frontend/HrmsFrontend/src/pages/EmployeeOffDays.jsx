import React, { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEmployeeOff } from "../services/offDays";

const EmployeeOffDays = () => {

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
    const fetchData = async () => {
      try {
        const data = await getEmployeeOff(userId);
        console.log(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }
  ,[]);

  const navigate = useNavigate();
  const [offDays] = useState([
    { id: 1, employee_id: 101, date: "2025-08-20" },
    { id: 2, employee_id: 101, date: "2025-08-21" },
  ]);

  return (
    <div className="text-white">
      {/* Header */}
      <div className="w-full flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Employee Off Days</h2>
        <button
          onClick={() => navigate("/off-days/add")}
          className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded"
        >
          Add Off Days
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-800 rounded-lg">
          <thead>
            <tr className="text-left border-b border-gray-600">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Employee ID</th>
              <th className="px-4 py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {offDays.length > 0 ? (
              offDays.map((off) => (
                <tr key={off.id} className="hover:bg-gray-700">
                  <td className="px-4 py-2">{off.id}</td>
                  <td className="px-4 py-2">{off.employee_id}</td>
                  <td className="px-4 py-2">{off.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-4 py-2 text-center">
                  No off days found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeOffDays;
