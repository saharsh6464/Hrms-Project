import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { EmployeeContext } from "../../context/EmployeeContext";
const LeaveLayout = ({ children }) => {
  const navigate = useNavigate();
  const { role } = useContext(EmployeeContext);

  // Only show Leave Requests if role is admin or hr (case-insensitive)
  const canViewRequests = role && (role.toLowerCase() === "admin" || role.toLowerCase() === "hr");

  return (
    <div className="text-white p-6">
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => navigate("/leave-balance")}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
        >
          Leave Balance
        </button>
        {canViewRequests && (
          <button
            onClick={() => navigate("/leave-requests")}
            className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded"
          >
            Leave Requests
          </button>
        )}
        <button
          onClick={() => navigate("/apply-leave")}
          className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
        >
          Apply Leave
        </button>
      </div>

      <div>{children}</div>
    </div>
  );
};

export default LeaveLayout;
