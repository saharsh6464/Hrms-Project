import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid, Cell
} from "recharts";

const data = [
  { day: "Mon", present: 80, remote: 10, late: 10 },
  { day: "Tue", present: 70, remote: 20, late: 10 },
  { day: "Wed", present: 90, remote: 5, late: 5 },
  { day: "Thu", present: 75, remote: 15, late: 10 },
  { day: "Fri", present: 85, remote: 10, late: 5 },
  { day: "Sat", present: 60, remote: 30, late: 10 },
  { day: "Sun", present: 50, remote: 40, late: 10 },
];

const COLORS = {
  present: "#4ade80",   // green
  remote: "#facc15",    // yellow
  late: "#f87171",      // red
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const data = payload.reduce((acc, item) => {
    acc[item.name] = item.value;
    return acc;
  }, {});
  return (
    <div className="bg-gray-700 text-white p-2 rounded shadow">
      <p className="font-semibold">{payload[0].payload.day}</p>
      <p>Present: {data.present}</p>
      <p>Remote: {data.remote}</p>
      <p>Late: {data.late}</p>
    </div>
  );
};

const AttendanceChart = () => {
  return (
    <div className="bg-gray-800 p-6 rounded-xl h-[350px]">
      <h2 className="mb-4 text-lg font-semibold text-white">Attendance Overview</h2>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="day" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="present" stackId="a" fill={COLORS.present} />
          <Bar dataKey="remote" stackId="a" fill={COLORS.remote} />
          <Bar dataKey="late" stackId="a" fill={COLORS.late} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttendanceChart;
