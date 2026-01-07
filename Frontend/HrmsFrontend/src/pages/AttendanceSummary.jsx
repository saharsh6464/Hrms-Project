import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { getAttendanceByid } from "../services/attendanceService";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

// A custom styled tooltip for a more professional look
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-gray-900 bg-opacity-90 border border-gray-700 rounded-lg shadow-xl backdrop-blur-sm">
        <p className="label text-purple-300 font-semibold">{`Date : ${label}`}</p>
        <p className="intro text-white">{`Total Hours : ${payload[0].value.toFixed(2)}`}</p>
        <p className="desc text-gray-400 text-sm">Total work hours for this day.</p>
      </div>
    );
  }
  return null;
};


const AttendanceSummary = () => {
  // --- STATE MANAGEMENT ---
  const [attendanceData, setAttendanceData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Only filter by date now
  const [filters, setFilters] = useState({ date: '' });

  // --- DATA FETCHING ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userData = sessionStorage.getItem("userData");
        let userId = null;
        let employeeName = "";
        if (userData) {
          try {
            const parsed = JSON.parse(userData);
            userId = parsed.employeeId;
            employeeName = parsed.employeeName || "";
          } catch (e) {
            userId = null;
            employeeName = "";
          }
        }
        if (!userId) {
          setError("User ID not found in session.");
          setLoading(false);
          return;
        }
        const data = await getAttendanceByid(userId);
        const dataWithName = Array.isArray(data)
          ? data.map((item) => ({ ...item, employeeName }))
          : [];
        setAttendanceData(dataWithName);
        setFilteredData(dataWithName);
      } catch (err) {
        setError("Failed to load data from the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Effect to apply filters whenever master data or filter values change
  useEffect(() => {
    let result = attendanceData;

    // Filter by date only
    if (filters.date) {
      result = result.filter(item => item.date === filters.date);
    }

    setFilteredData(result);
    setCurrentPage(1); // Reset to the first page when filters change
  }, [filters, attendanceData]);


  // --- DATA TRANSFORMATION FOR CHART ---
  // Using useMemo to prevent recalculating on every render, only when filteredData changes
  const hoursPerDayData = useMemo(() => {
    if (!filteredData || filteredData.length === 0) {
      return [];
    }
    const dailyTotals = filteredData.reduce((acc, entry) => {
      const date = entry.date;
      acc[date] = (acc[date] || 0) + entry.totalHours;
      return acc;
    }, {});

    return Object.keys(dailyTotals).sort().map(date => ({
      date,
      "Total Hours": parseFloat(dailyTotals[date].toFixed(2))
    }));
  }, [filteredData]);


  // --- PAGINATION LOGIC ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handleNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const handlePreviousPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({ date: '' });
  };
  
  // --- RENDER LOGIC ---
  if (loading) return <div className="text-white p-4 text-center">Loading attendance data...</div>;
  if (error) return <div className="text-red-500 p-4 text-center">{error}</div>;

  return (
    <div className="text-white p-4 md:p-6 font-inter">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-100">Attendance Dashboard</h2>
      
      {/* PROFESSIONAL BAR CHART SECTION */}
      <div className="grid grid-cols-1 gap-6 mb-8">
        <div className="bg-gray-900 p-6 rounded-xl shadow-2xl border border-gray-700 relative">
          <h3 className="text-xl font-semibold mb-4 text-purple-300">Total Hours Logged Per Day</h3>
          <ResponsiveContainer width="100%" height={350}>
            {hoursPerDayData.length > 0 ? (
              <BarChart data={hoursPerDayData} margin={{ top: 5, right: 20, left: 10, bottom: 70 }}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.9} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" strokeOpacity={0.5} />
                <XAxis dataKey="date" stroke="#cbd5e0" angle={-45} textAnchor="end" height={80} interval={0} tick={{ fontSize: 12 }} />
                <YAxis stroke="#cbd5e0" tick={{ fontSize: 12 }} label={{ value: 'Hours', angle: -90, position: 'insideLeft', fill: '#cbd5e0', dy: 40 }} />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}
                />
                <Legend wrapperStyle={{ color: '#e2e8f0', paddingTop: '40px' }} />
                <Bar dataKey="Total Hours" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
              </BarChart>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                No data available for the selected filters.
              </div>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* FILTER & SEARCH SECTION - IMPROVED UI */}
      {/* The new layout uses a flexbox to create a clean, horizontal row on larger screens, and wraps on smaller ones. */}
      <div className="mb-8">
        <div className="bg-gray-900 p-4 rounded-xl shadow-2xl border border-gray-700 flex flex-col md:flex-row md:items-end justify-center md:gap-4 gap-2">
          {/* Filter input container */}
          <div className="flex flex-col flex-grow">
            <label htmlFor="date-filter" className="text-purple-300 font-medium mb-1 text-sm">
              Filter by Date
            </label>
            <input
              id="date-filter"
              type="date"
              name="date"
              value={filters.date}
              onChange={handleFilterChange}
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            />
          </div>
          
          {/* Clear filter button */}
          <button
            onClick={clearFilters}
            className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors flex-shrink-0"
          >
            Clear Filter
          </button>
        </div>
      </div>

      {/* DATA TABLE SECTION */}
      <div className="overflow-x-auto bg-gray-900 rounded-xl shadow-2xl border border-gray-700 p-4">
        <table className="min-w-full bg-gray-800 rounded-lg overflow-hidden">
          <thead>
            <tr className="text-left bg-gray-700 border-b border-gray-600">
              {/* <th className="px-4 py-3 text-purple-200">ID</th> */}
              <th className="px-4 py-3 text-purple-200">Employee Name</th>
              <th className="px-4 py-3 text-purple-200">Date</th>
              <th className="px-4 py-3 text-purple-200">First Check-In</th>
              <th className="px-4 py-3 text-purple-200">Last Check-Out</th>
              <th className="px-4 py-3 text-purple-200">Total Hours</th>
              <th className="px-4 py-3 text-purple-200">Status</th>
              <th className="px-4 py-3 text-purple-200">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? currentItems.map((summary) => (
              <tr key={summary.date + summary.firstCheckIn} className="hover:bg-gray-700 transition-colors border-b border-gray-700 last:border-b-0">
                {/* <td className="px-4 py-3">{summary.id}</td> */}
                <td className="px-4 py-3">{summary.employeeName}</td>
                <td className="px-4 py-3">{summary.date}</td>
                <td className="px-4 py-3">
                  {summary.firstCheckIn ? new Date(summary.firstCheckIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                </td>
                <td className="px-4 py-3">
                  {summary.lastCheckOut ? new Date(summary.lastCheckOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                </td>
                <td className="px-4 py-3">{summary.totalHours.toFixed(2)}</td>
                <td className="px-4 py-3">{summary.status}</td>
                <td className="px-4 py-3">
                  <Link to={`/summary/${summary.id}`} className="text-indigo-400 hover:text-indigo-300 hover:underline font-medium">
                    View
                  </Link>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="7" className="text-center py-8 text-gray-500">No records match the current filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION CONTROLS */}
      {filteredData.length > itemsPerPage && (
        <div className="flex justify-center items-center mt-8 space-x-4">
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full shadow-lg disabled:bg-gray-600 disabled:cursor-not-allowed transform transition-transform duration-200 hover:scale-105"
          >
            Previous
          </button>
          <span className="text-white px-4 py-2 flex items-center justify-center text-lg font-semibold">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full shadow-lg disabled:bg-gray-600 disabled:cursor-not-allowed transform transition-transform duration-200 hover:scale-105"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AttendanceSummary;
