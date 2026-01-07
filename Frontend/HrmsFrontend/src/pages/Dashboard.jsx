import { Link } from "react-router-dom";
import CardStats from "../components/CardStats";
import AttendanceChart from "../components/AttendanceChart";
import ScheduleList from "../components/ScheduleList";
import AttendanceTable from "../components/AttendanceTable";
import CalendarWithHolidays from "../components/CalendarWithHolidays";
import { ChevronRight } from "lucide-react"; // Add this import

const Dashboard = () => {
  return (
    <div className="p-6 space-y-6 bg-gray-900 text-gray-100 min-h-screen">
      {/* Header and Stats Row */}
      <div>
        <h1 className="text-2xl font-bold mb-6 text-white">
          Dashboard Overview
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <CardStats
            title="Total Employees"
            value="560"
            growth="12%"
            bgColor="bg-gray-800"
            borderColor="border-indigo-500"
          />
          <CardStats
            title="Present Today"
            value="470"
            decline="8%"
            bgColor="bg-gray-800"
            borderColor="border-green-500"
          />
          <CardStats
            title="On Leave"
            value="32"
            growth="5%"
            bgColor="bg-gray-800"
            borderColor="border-amber-500"
          />
          <CardStats
            title="Active Projects"
            value="250"
            growth="12%"
            bgColor="bg-gray-800"
            borderColor="border-purple-500"
          />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Charts and Table */}
        <div className="lg:col-span-2 space-y-6">
          {/* Attendance Chart */}
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-4 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Attendance Overview</h2>
              <select className="bg-gray-700 border border-gray-600 rounded-md px-3 py-1 text-sm">
                <option>This Month</option>
                <option>Last Month</option>
                <option>This Quarter</option>
              </select>
            </div>
            <AttendanceChart darkMode={true} />
          </div>

          {/* Attendance Table */}
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-4 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Recent Attendance</h2>
              <Link
                to="/AttendanceLogs"
                className="text-indigo-400 hover:text-indigo-300 text-sm flex items-center gap-1"
              >
                <span>View All</span>
                <ChevronRight size={16} />
              </Link>
            </div>
            <AttendanceTable darkMode={true} />
          </div>
        </div>

        {/* Right Column - Calendar and Schedule */}
        <div className="space-y-6">
          {/* Calendar - FIX APPLIED HERE */}
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-4 shadow-lg max-w-full overflow-x-auto">
            <CalendarWithHolidays darkMode={true} />
          </div>

          {/* Schedule */}
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-4 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Today's Schedule</h2>
              <button className="text-indigo-400 hover:text-indigo-300 text-sm">
                View All
              </button>
            </div>
            <ScheduleList darkMode={true} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;