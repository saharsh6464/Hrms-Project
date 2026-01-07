import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { getHoliday } from "../../services/Holiday";
import { EmployeeContext } from "../../context/EmployeeContext";

const Holidays = () => {
  const { role } = useContext(EmployeeContext);

  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHolidays = async () => {
      try {
        const data = await getHoliday();
        setHolidays(data);
      } catch (e) {
        setHolidays([]);
      } finally {
        setLoading(false);
      }
    };
    fetchHolidays();
  }, []);

  // Check role in lowercase for both sides
  const canAddHoliday = role && (role.toLowerCase() === "admin" || role.toLowerCase() === "hr");

  return (
    <div className="text-white">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">All Holidays</h2>
        {canAddHoliday && (
          <Link
            to="/holidays/add"
            className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded"
          >
            Add Holiday
          </Link>
        )}
      </div>
      <div className="overflow-x-auto">
        {loading ? (
          <div className="p-4 text-center text-gray-400">Loading holidays...</div>
        ) : (
          <table className="min-w-full bg-gray-800 rounded-lg">
            <thead>
              <tr className="text-left border-b border-gray-600">
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Holiday Name</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {holidays.length > 0 ? (
                holidays.map((holiday) => (
                  <tr key={holiday.id} className="hover:bg-gray-700">
                    <td className="px-4 py-2">{holiday.id}</td>
                    <td className="px-4 py-2">{holiday.holidayName}</td>
                    <td className="px-4 py-2">
                      {holiday.date
                        ? new Date(holiday.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "2-digit",
                          })
                        : ""}
                    </td>
                    <td className="px-4 py-2">
                      <Link
                        to={`/holidays/${holiday.id}`}
                        className="text-indigo-400 hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-gray-400">
                    No holidays found.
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

export default Holidays;
