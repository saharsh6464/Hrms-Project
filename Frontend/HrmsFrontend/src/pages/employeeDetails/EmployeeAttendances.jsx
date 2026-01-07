import React, { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { getAttendanceByid } from '../../services/attendanceService';
import { ClockIcon, CalendarDaysIcon, CheckCircleIcon, DocumentMagnifyingGlassIcon } from '@heroicons/react/24/outline';

// A reusable component for custom tooltips in charts
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-gray-700/80 backdrop-blur-sm p-4 rounded-lg border border-gray-600 shadow-lg">
        <p className="text-gray-200 font-semibold">{`Date: ${label || data.name}`}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color }}>
            {`${p.name}: ${p.value.toFixed(2)}`} {p.name === 'Hours' ? 'hrs' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const EmployeeAttendances = () => {
  const { id } = useParams();
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAttendance = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getAttendanceByid(id);
        setAttendanceData(data || []);
      } catch (err) {
        console.error('Error fetching attendance:', err);
        setError('Failed to load attendance data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [id]);

  const { totalPresent, totalHours, statusSummary } = useMemo(() => {
    const presentDays = attendanceData.filter(a => a.status && a.status.toLowerCase() !== 'absent').length;
    const hours = attendanceData.reduce((sum, a) => sum + (a.totalHours || 0), 0);
    
    const summary = attendanceData.reduce((acc, record) => {
      if (!record.status) return acc;
      const status = record.status;
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    const pieData = Object.keys(summary).map(name => ({ name, value: summary[name] }));

    return {
      totalPresent: presentDays,
      totalHours: hours.toFixed(2),
      statusSummary: pieData,
    };
  }, [attendanceData]);

  const formatTime = (datetime) =>
    datetime ? new Date(datetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : 'N/A';
  
  const STATUS_COLORS = {
    'Present': '#10B981', 'Half Day': '#A78BFA', 'Short': '#F97316',
    'Absent': '#9CA3AF', 'Review': '#F59E0B', 'Off Day': '#D1D5DB',
    'Weekly Off': '#6B7280', 'Policy Missing': '#EF4444', 'On Time': '#34D399',
    'Late': '#F87171', 'Leave': '#FBBF24', 'Full Day': '#3B82F6',
    'Remote': '#6366F1', 'Interview': '#EC4899', 'Office': '#06B6D4',
  };

  const summaryCards = [
    { title: 'Total Days Present', value: totalPresent, icon: CheckCircleIcon, color: 'text-emerald-400' },
    { title: 'Total Records Found', value: attendanceData.length, icon: CalendarDaysIcon, color: 'text-sky-400' },
    { title: 'Total Hours Logged', value: `${totalHours} hrs`, icon: ClockIcon, color: 'text-violet-400' },
  ];

  if (loading) return <div className="flex justify-center items-center h-64"><p className="text-white">Loading Attendance Data...</p></div>;
  if (error) return <div className="bg-red-900/50 text-red-300 p-4 rounded-lg text-center">{error}</div>;
  if (attendanceData.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-gray-800/50 rounded-xl">
        <DocumentMagnifyingGlassIcon className="mx-auto h-16 w-16 text-gray-500" />
        <h3 className="mt-4 text-xl font-semibold text-white">No Attendance Records</h3>
        <p className="mt-2 text-gray-400">There is no attendance data available for this employee yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {summaryCards.map((card, i) => (
          <div key={i} className="bg-gray-800/50 rounded-xl p-5 flex items-center gap-5 shadow-lg ring-1 ring-white/10">
            <div className={`p-3 bg-gray-700/50 rounded-lg ${card.color}`}>
              <card.icon className="h-8 w-8" />
            </div>
            <div>
              <h4 className="text-gray-400 text-sm font-medium">{card.title}</h4>
              <p className="text-2xl font-bold text-white">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 p-4 rounded-xl shadow-lg ring-1 ring-white/10">
          <h3 className="text-white text-lg font-semibold mb-4 px-2">Daily Hours Worked</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendanceData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(107, 114, 128, 0.2)' }} />
              <Bar dataKey="totalHours" name="Hours" fill="url(#colorHours)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800/50 p-4 rounded-xl shadow-lg ring-1 ring-white/10">
          <h3 className="text-white text-lg font-semibold mb-4 px-2">Attendance Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={statusSummary} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} labelLine={false} label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}>
                {statusSummary.map((entry) => <Cell key={`cell-${entry.name}`} fill={STATUS_COLORS[entry.name] || '#E5E7EB'} />)}
              </Pie>
              <Legend iconSize={10} wrapperStyle={{ fontSize: '14px', color: '#D1D5DB' }}/>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Attendance Table */}
      <div>
        <h3 className="text-xl font-semibold text-white mb-4">Detailed Records</h3>
        <div className="overflow-hidden rounded-xl ring-1 ring-white/10">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-800">
                <tr>
                  {['Date', 'Check In', 'Check Out', 'Total Hours', 'Remarks', 'Status'].map(header => (
                     <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-gray-800/50 divide-y divide-gray-700/50">
                {attendanceData.map((a, index) => (
                  <tr key={a.id || index} className="hover:bg-gray-700/40 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{a.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{formatTime(a.firstCheckIn)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{formatTime(a.lastCheckOut)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{(a.totalHours || 0).toFixed(2)} hrs</td>
                    <td className="px-6 py-4 text-sm text-gray-400 max-w-xs truncate">{a.remarks || '--'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full" style={{ backgroundColor: STATUS_COLORS[a.status] || '#E5E7EB', color: ['#9CA3AF', '#D1D5DB', '#6B7280'].includes(STATUS_COLORS[a.status]) ? 'black' : 'white' }}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeAttendances;