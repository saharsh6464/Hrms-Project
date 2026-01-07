import React, { useState, useContext, useEffect, Fragment } from "react";
import { useParams } from "react-router-dom";
import { EmployeeContext } from "../../context/EmployeeContext";
import { fetchPersonalDetails, UpdateRole } from "../../services/employeeService";
import EmployeeOverview from "./EmployeeOverview";
import EmployeeAttendances from "./EmployeeAttendances";
import EmployeeLeaves from "./EmployeeLeaves";
import EmployeeProjects from "./EmployeeProjects";
import {
  PencilSquareIcon,
  ArrowDownTrayIcon,
  UserIcon,
  ShieldCheckIcon,
  EllipsisVerticalIcon,
} from "@heroicons/react/24/outline";
import { Transition, Menu } from "@headlessui/react";
import { getRoles } from "../../services/role";

const TABS = [
  { id: "overview", name: "Overview" },
  { id: "attendance", name: "Attendance" },
  { id: "leaves", name: "Leaves" },
  { id: "projects", name: "Projects" },
  { id: "accountAccess", name: "Account Access" },
];

const EmployeeDetailWrapper = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const { id } = useParams();
  const { employee, setEmployeeDetails } = useContext(EmployeeContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const loadEmployee = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPersonalDetails(id);
        const rolesdata = await getRoles();
        setRoles(rolesdata);
        setEmployeeDetails(data);
        setSelectedRole(data.role?.name || ""); // preload current role
      } catch (e) {
        console.error("Failed to fetch employee", e);
        setError(
          "Could not load employee profile. Please check the ID and try again."
        );
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      loadEmployee();
    }
  }, [id, setEmployeeDetails]);
const handleUpdateRole = async () => {
  try {
    setUpdating(true);

    // Find the role object by selected name
    const roleObj = roles.find((r) => r.name === selectedRole);

    if (!roleObj) {
      alert("Invalid role selected.");
      return;
    }

    // Send only the role id, as your backend expects
    const updatedEmployee = await UpdateRole(id, {
      role: { id: roleObj.id },
    });

    setEmployeeDetails(updatedEmployee); // update context with fresh data
    alert("Role updated successfully!");
  } catch (err) {
    console.error("Failed to update role:", err);
    alert("Failed to update role. Please try again.");
  } finally {
    setUpdating(false);
  }
};


  if (loading)
    return (
      <div className="text-white text-center mt-20 text-lg">
        Loading Employee Profile...
      </div>
    );
  if (error)
    return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-red-900/40 text-red-300 border border-red-700 rounded-lg text-center">
        {error}
      </div>
    );
  if (!employee)
    return (
      <div className="text-white text-center mt-20">
        No employee data found.
      </div>
    );

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <EmployeeOverview />;
      case "attendance":
        return <EmployeeAttendances />;
      case "leaves":
        return <EmployeeLeaves />;
      case "projects":
        return <EmployeeProjects />;
      case "accountAccess":
        return (
          <div>
            <h2 className="text-2xl font-semibold text-white mb-6">
              Account Access & Role
            </h2>
            <div className="max-w-xl space-y-8">
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-300"
                >
                  Username
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <UserIcon
                      className="h-5 w-5 text-gray-400"
                      aria-hidden="true"
                    />
                  </div>
                  <input
                    id="username"
                    type="text"
                    value={employee.email}
                    readOnly
                    className="w-full bg-gray-700/50 text-white border border-gray-600 rounded-lg pl-10 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="role"
                  className="block text-sm font-medium text-gray-300"
                >
                  Role
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <ShieldCheckIcon
                      className="h-5 w-5 text-gray-400"
                      aria-hidden="true"
                    />
                  </div>
                  <select
                    id="role"
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full appearance-none bg-gray-700/50 text-white border border-gray-600 rounded-lg pl-10 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {roles.map((role) => (
                      <option key={role.name} value={role.name}>
                        {role.name}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                    <svg
                      className="h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Changing the role will alter user permissions across the
                  application.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleUpdateRole}
                  disabled={updating}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 ${
                    updating
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  } text-white font-semibold rounded-lg transition-transform hover:scale-105 focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500`}
                >
                  {updating ? "Updating..." : "Update Access"}
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans antialiased">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Fixed Header */}
        <header className="bg-gray-800/70 backdrop-blur-sm rounded-xl shadow-2xl ring-1 ring-white/10 p-6 mb-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            {/* Employee Info - Left Side */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-5">
                <img
                  src={`https://i.pravatar.cc/150?u=${employee.id}`}
                  alt={employee.name}
                  className="w-24 h-24 rounded-full ring-4 ring-offset-4 ring-offset-gray-800 ring-blue-500 flex-shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h1 className="text-3xl font-bold text-white truncate">
                    {employee.name}
                  </h1>
                  <p className="text-gray-400 text-lg">
                    {employee.role.name} &bull; {employee.department.name}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Actions Dropdown - Right Side */}
            <div className="lg:col-span-1 flex justify-end">
              <Menu as="div" className="relative inline-block text-left">
                <div>
                  <Menu.Button className="inline-flex items-center justify-center w-10 h-10 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800">
                    <span className="sr-only">Open options</span>
                    <EllipsisVerticalIcon className="h-5 w-5" aria-hidden="true" />
                  </Menu.Button>
                </div>

                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="opacity-100 scale-100"
                  leaveTo="opacity-0 scale-95"
                >
                  <Menu.Items className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-lg bg-gray-800 shadow-2xl ring-1 ring-white/10 focus:outline-none">
                    <div className="py-1">
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            className={`${
                              active ? 'bg-gray-700' : ''
                            } group flex w-full items-center px-4 py-3 text-sm text-white transition-colors duration-150`}
                          >
                            <PencilSquareIcon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-white" />
                            Edit Profile
                          </button>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            className={`${
                              active ? 'bg-gray-700' : ''
                            } group flex w-full items-center px-4 py-3 text-sm text-white transition-colors duration-150`}
                          >
                            <ArrowDownTrayIcon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-white" />
                            Export Data
                          </button>
                        )}
                      </Menu.Item>
                      <div className="border-t border-gray-700 my-1"></div>
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            className={`${
                              active ? 'bg-gray-700' : ''
                            } group flex w-full items-center px-4 py-3 text-sm text-white transition-colors duration-150`}
                          >
                            <UserIcon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-white" />
                            View Public Profile
                          </button>
                        )}
                      </Menu.Item>
                    </div>
                  </Menu.Items>
                </Transition>
              </Menu>
            </div>
          </div>
        </header>

        {/* Sticky Tab Navigation */}
        <nav className="sticky top-0 z-40 bg-gray-900/95 backdrop-blur-sm rounded-xl mb-6 shadow-lg">
          <div className="border-b border-gray-700">
            <div className="flex space-x-2 sm:space-x-4 px-3 overflow-x-auto scrollbar-hide">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap py-3 px-4 border-b-2 font-medium text-sm sm:text-base transition-all duration-200 ease-in-out flex-shrink-0
                    ${
                      activeTab === tab.id
                        ? "border-blue-500 text-blue-400"
                        : "border-transparent text-gray-400 hover:text-white hover:border-gray-500"
                    }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <Transition
          as={Fragment}
          show={true}
          appear={true}
          enter="transition-opacity duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
        >
          <section className="bg-gray-800/50 rounded-xl shadow-xl ring-1 ring-white/10 p-6 sm:p-8">
            {renderTabContent()}
          </section>
        </Transition>
      </main>
    </div>
  );
};

export default EmployeeDetailWrapper;
