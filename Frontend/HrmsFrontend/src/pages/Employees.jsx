import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { FetchEmployees } from "../services/employeeService";
// 1. Import icons for a richer UI
import { FiPlus, FiSearch, FiBriefcase, FiUser, FiUsers } from 'react-icons/fi';

// Helper function to generate a color from a string for the avatar background
const generateColor = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
  return "00000".substring(0, 6 - c.length) + c;
};


const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getAllEmployees = async () => {
      try {
        const response = await FetchEmployees();
        setEmployees(response || []); // Ensure response is an array
      } catch (error) {
        console.error("Failed to fetch employees:", error);
        setEmployees([]); // Set to empty array on error
      } finally {
        setLoading(false);
      }
    };
    getAllEmployees();
  }, []);

  // Get a unique list of departments for the filter dropdown
  const departmentOptions = useMemo(() => {
    if (!employees || employees.length === 0) return ["All"];
    const departments = employees.map(emp => emp.department).filter(Boolean); // Filter out null/undefined departments
    return ["All", ...new Set(departments)];
  }, [employees]);

  // Memoized filtered employees
  const filteredEmployees = useMemo(() => {
    if (!employees) return [];
    return employees.filter((emp) => {
      const matchesDepartment =
        departmentFilter === "All" || emp.department === departmentFilter;
      const matchesSearch =
        emp.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesDepartment && matchesSearch;
    });
  }, [employees, searchTerm, departmentFilter]);

  return (
    <div className="p-4 md:p-8 bg-gray-900 min-h-screen text-white font-inter">
      {/* --- HEADER --- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Employee Directory</h1>
          <p className="text-gray-400 mt-1">{filteredEmployees.length} employees found</p>
        </div>
        <Link
          to="/employees/add"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 mt-4 sm:mt-0"
        >
          <FiPlus size={20} />
          Add Employee
        </Link>
      </div>

      {/* --- SEARCH & FILTER CONTROLS --- */}
      <div className="mb-8 p-4 bg-gray-800/50 rounded-xl border border-gray-700 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <FiSearch className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>
        <div className="relative">
          <FiBriefcase className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400" />
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="w-full sm:w-auto appearance-none pl-12 pr-8 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          >
            {departmentOptions.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* --- LOADING & EMPTY STATE --- */}
      {loading ? (
        <div className="text-center py-10 text-gray-400">Loading employees...</div>
      ) : filteredEmployees.length === 0 ? (
        <div className="text-center py-20 bg-gray-800/30 rounded-xl">
            <FiUsers size={60} className="mx-auto text-gray-500" />
            <h3 className="mt-4 text-xl font-semibold text-white">No Employees Found</h3>
            <p className="text-gray-400">Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <>
          {/* --- EMPLOYEE CARD GRID --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredEmployees.map((employee) => (
              <div key={employee.id} className="bg-gray-800 rounded-xl border border-gray-700 p-5 flex flex-col justify-between shadow-md hover:shadow-indigo-500/30 hover:border-indigo-500 transition-all duration-300 transform hover:-translate-y-1">
                <div>
                  {/* Card Header: Avatar and Name */}
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white"
                      style={{ backgroundColor: `#${generateColor(employee.name)}`}}
                    >
                      {employee.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">{employee.name}</h2>
                      <p className="text-sm text-gray-400">ID: {employee.id}</p>
                    </div>
                  </div>
                  
                  {/* Card Body: Department and Role Badges */}
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-300">
                      <FiBriefcase className="text-indigo-400" />
                      <span>{employee.department}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <FiUser className="text-indigo-400" />
                      <span>{employee.role}</span>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Action Button */}
                <div className="mt-6">
                   <Link
                      to={`/employees/${employee.id}`}
                      className="w-full block text-center bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                      View Profile
                    </Link>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Employees;