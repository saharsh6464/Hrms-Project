import {
  Home,
  Users,
  Briefcase,
  Calendar,
  Sun,
  Moon,
  Folder,
  UserX,
  User,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { EmployeeContext } from "../context/EmployeeContext";

const Sidebar = () => {
  const { role } = useContext(EmployeeContext);

  // Get employeeId from session storage
  let employeeId = null;
  const userDataStr = sessionStorage.getItem("userData");
  if (userDataStr) {
    try {
      const userData = JSON.parse(userDataStr);
      employeeId = userData.employeeId;
    } catch {
      employeeId = null;
    }
  }

  // Check if user is admin or hr (case-insensitive)
  const isAdminOrHr =
    role &&
    (role.toLowerCase() === "admin" || role.toLowerCase() === "hr");

  // Define menu items with "protected" flag only for those restricted to admin/hr
  const menu = [
    {
      icon: <Users size={18} />,
      label: "All Employees",
      path: "/employees",
      protected: true,
    },
    { icon: <Briefcase size={18} />, label: "Departments", path: "/departments" ,protected: true},
    { icon: <Calendar size={18} />, label: "My Attendance", path: "/attendance" },
    { icon: <Calendar size={18} />, label: "My Attendance Logs", path: "/AttendanceLogs" },
    { icon: <Calendar size={18} />, label: "Leaves", path: "/leave-balance" },
    { icon: <Calendar size={18} />, label: "Roles", path: "/roles" ,protected: true},
    { icon: <Calendar size={18} />, label: "Holidays", path: "/holidays" },
    { icon: <Calendar size={18} />, label: "Attendance Policy", path: "/Policy", protected: true },
    { icon: <Folder size={18} />, label: "Projects", path: "/projects", protected: true },
    { icon: <UserX size={18} />, label: "Employee Off", path: "/employee-off", protected: true },
  ];

  // Add "My Profile" at the top if employeeId is available
  if (employeeId) {
    menu.unshift({
      icon: <User size={18} />,
      label: "My Profile",
      path: `/employees/${employeeId}`,
    });
  }

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen p-4 flex flex-col justify-between">
      <div>
        <h2 className="text-2xl font-bold mb-6">AIMLWARE</h2>
        <ul className="space-y-2">
          {menu
            .filter((item) => !item.protected || isAdminOrHr)
            .map((item, idx) => (
              <li key={idx}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 p-2 rounded hover:bg-gray-800 text-white ${
                      isActive ? "bg-gray-800" : ""
                    }`
                  }
                >
                  {item.icon}
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
        </ul>
      </div>
      <div className="flex justify-between mt-8">
        <Sun className="cursor-pointer" />
        <Moon className="cursor-pointer" />
      </div>
    </aside>
  );
};

export default Sidebar;
