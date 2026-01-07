import { Search, Bell, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigation hook

const Topbar = () => {
  const [time, setTime] = useState(new Date());
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [employeeName, setEmployeeName] = useState("");
  const [role, setRole] = useState("");
  const [employeeId, setEmployeeId] = useState(null);

  const navigate = useNavigate(); // ✅ use navigate

  useEffect(() => {
    // Load user data from sessionStorage
    const userDataStr = sessionStorage.getItem("userData");
    if (userDataStr) {
      try {
        const userData = JSON.parse(userDataStr);
        setEmployeeName(userData.employeeName || "");
        setRole(userData.role || "");
        setEmployeeId(userData.employeeId || null);
      } catch (error) {
        console.error("Error parsing userData from sessionStorage:", error);
      }
    }

    // Update time every second
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) =>
    date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  const formatDate = (date) =>
    date.toLocaleDateString("en-IN", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });

  // ✅ Logout handler
  const handleLogout = () => {
    sessionStorage.removeItem("jwt");       // remove JWT
    sessionStorage.removeItem("userData");  // remove stored user data
    navigate("/login");                     // redirect to login page
  };

  return (
    <header className="flex justify-between items-center p-5 bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800 shadow-xl">
      {/* Left: greeting */}
      <div>
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold text-white">
            Hello {employeeName} 👋
          </h2>
          <span className="px-3 py-1 text-xs font-small bg-indigo-900/30 text-indigo-300 rounded-full border border-indigo-800">
            {role}
          </span>
        </div>
        <div className="flex items-center gap-3 mt-1">
          <p className="text-sm text-gray-400 font-medium">{formatDate(time)}</p>
          <span className="text-gray-600">•</span>
          <p className="text-sm text-gray-400 font-medium">{formatTime(time)}</p>
        </div>
      </div>

      {/* Right: search, notifications, dropdown */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            size={18}
          />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 w-72 rounded-lg bg-gray-800 text-white outline-none
                      border border-gray-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500
                      transition-all duration-200 placeholder-gray-500 text-sm"
          />
        </div>

    

        {/* User dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 pl-1 pr-4 py-1.5 rounded-full bg-gray-800 hover:bg-gray-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <div
              className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full
                          flex items-center justify-center text-base font-semibold text-white"
            >
              {employeeName ? employeeName.charAt(0).toUpperCase() : "?"}
            </div>
            <span className="text-gray-300 font-medium hidden sm:block">
              {employeeName}
            </span>
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform duration-200 ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-lg shadow-xl border border-gray-700 z-50 animate-fade-in-down origin-top-right">
              <div className="p-4 border-b border-gray-700">
                <p className="text-base font-medium text-white">{employeeName}</p>
                <p className="text-xs text-gray-400">{role}</p>
              </div>
              <ul className="py-1">
                <li>
                  <a
                    href={
                      employeeId
                        ? `http://localhost:5173/employees/${employeeId}`
                        : "#"
                    }
                    className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-150"
                  >
                    Profile
                  </a>
                </li>
               
                <li>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-800 hover:text-white transition-colors duration-150"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
