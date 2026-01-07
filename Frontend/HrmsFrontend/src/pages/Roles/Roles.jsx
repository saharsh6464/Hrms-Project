import React, { useState, useEffect, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getRoles } from "../../services/role";
import { EmployeeContext } from "../../context/EmployeeContext";
import { getLeaveReq } from "../../services/LeaveRequest";
const Roles = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const { role } = useContext(EmployeeContext);

  // Only allow add if admin or hr (case-insensitive)
  const canAddRole =
    role && (role.toLowerCase() === "admin" || role.toLowerCase() === "hr");

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await getRoles(); // Assuming it returns a Promise
        console.log(response);
        setRoles(response); // Adjust if the API wraps data (e.g., response.data)
      } catch (error) {
        console.error("Error fetching roles:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, []);

  return (
    <div className="text-white">
      {/* Header */}
      <div className="w-full flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">All Roles</h2>
        {canAddRole && (
          <button
            onClick={() => navigate("/roles/add")}
            className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded"
          >
            Add Role
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {loading ? (
          <p>Loading roles...</p>
        ) : (
          <table className="min-w-full bg-gray-800 rounded-lg">
            <thead>
              <tr className="text-left border-b border-gray-600">
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Role Name</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {roles.length > 0 ? (
                roles.map((role) => (
                  <tr key={role.id} className="hover:bg-gray-700">
                    <td className="px-4 py-2">{role.id}</td>
                    <td className="px-4 py-2">{role.name}</td>
                    <td className="px-4 py-2">
                      <Link
                        to={`/roles/${role.id}`}
                        className="text-indigo-400 hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="px-4 py-2 text-center">
                    No roles found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Roles;
