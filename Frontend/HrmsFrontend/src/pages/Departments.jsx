import React, { useEffect, useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getDepartments } from "../services/departments";
import { EmployeeContext } from "../context/EmployeeContext";

const Departments = () => {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const { role } = useContext(EmployeeContext);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await getDepartments();
        setDepartments(data);
      } catch (e) {
        alert("Error fetching department data");
        console.error(e);
      }
    };
    getData();
  }, []);

  // Only allow add if admin or hr (case-insensitive)
  const canAddDepartment = role && (role.toLowerCase() === "admin" || role.toLowerCase() === "hr");

  return (
    <div className="text-white">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">All Departments</h2>
        {canAddDepartment && (
          <button
            onClick={() => navigate("/departments/add")}
            className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded"
          >
            Add Department
          </button>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-800 rounded-lg">
          <thead>
            <tr className="text-left border-b border-gray-600">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Department Name</th>
              <th className="px-4 py-2">Head of Department</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept.id} className="hover:bg-gray-700">
                <td className="px-4 py-2">{dept.id}</td>
                <td className="px-4 py-2">{dept.name}</td>
                <td className="px-4 py-2">{dept.headOfDepartment}</td>
                <td className="px-4 py-2">
                  <Link
                    to={`/departments/${dept.id}`}
                    className="text-indigo-400 hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Departments;
