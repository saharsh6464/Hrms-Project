import { useState } from "react";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";

const CalendarWithHolidays = () => {
  // currentDate will be initialized to the current date, e.g., July 29, 2025
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showHolidays, setShowHolidays] = useState(false);
  const [selectedHoliday, setSelectedHoliday] = useState(null);
  const [hoveredHoliday, setHoveredHoliday] = useState(null); // State for the holiday being hovered over

  // Sample holiday data
  // Dates are in 'YYYY-MM-DD' format.
  // I've included holidays for July 2025 based on the current date context.
  const holidays = {
    // Existing holidays for demonstration
    "2023-12-25": { name: "Christmas Day", description: "Celebration of the birth of Jesus Christ" },
    "2024-01-01": { name: "New Year's Day", description: "First day of the Gregorian calendar year" },
    "2024-02-14": { name: "Valentine's Day", description: "Celebration of romantic love" },

    // Hardcoded holidays for July 2025 (based on the current date context)
    // You can modify these or fetch them dynamically
    "2025-07-04": { name: "Independence Day (US)", description: "United States national holiday" },
    "2025-07-15": { name: "Guru Purnima", description: "Festival celebrating spiritual teachers/gurus" }, // Added more descriptive name
    "2025-07-26": { name: "Kargil Vijay Diwas", description: "Commemorates India's victory in the Kargil War" },
  };

  // Helper to get the total number of days in a given month
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Helper to get the day of the week (0-6) for the 1st of the month
  const getFirstDayOfMonth = (year, month) => {
    // getDay() returns 0 for Sunday, 1 for Monday, ..., 6 for Saturday
    return new Date(year, month, 1).getDay();
  };

  // Navigate to the previous month
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedHoliday(null); // Clear selected holiday popup on month change
    setHoveredHoliday(null); // Clear hovered holiday tooltip on month change
  };

  // Navigate to the next month
  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedHoliday(null); // Clear selected holiday popup on month change
    setHoveredHoliday(null); // Clear hovered holiday tooltip on month change
  };

  // Renders the calendar grid
  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth(); // 0-indexed (e.g., 6 for July)
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayIndex = getFirstDayOfMonth(year, month); // Day of week (0-6) for the 1st of the month

    const days = [];
    let day = 1;

    // Loop through a maximum of 6 weeks to cover all days in a month
    for (let i = 0; i < 6; i++) {
      const week = [];
      // Loop through 7 days of the week (Sunday to Saturday)
      for (let j = 0; j < 7; j++) {
        // Condition for empty cells:
        // 1. If it's the first week (i=0) and the current day of the week (j) is before the 1st day of the month (firstDayIndex)
        // 2. If the current day (day) exceeds the total days in the month (daysInMonth)
        if ((i === 0 && j < firstDayIndex) || day > daysInMonth) {
          week.push(<td key={`empty-${i}-${j}`} className="p-2"></td>);
        } else {
          // Format date as 'YYYY-MM-DD' to match keys in the `holidays` object
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const isHoliday = holidays[dateStr]; // Check if this date is a holiday
          // Check if the current calendar day is today's date
          const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();

          // Tailwind CSS classes for day cells
          const dayCellClasses = `w-8 h-8 flex items-center justify-center rounded-full transition-colors
            ${isToday ? 'bg-indigo-600 text-white font-bold' : 'text-gray-300'}
            ${isHoliday && showHolidays ? 'bg-red-900/50 text-red-400 font-semibold' : ''}
            hover:bg-gray-700 cursor-pointer`;

          week.push(
            <td key={`day-${dateStr}`} className="relative p-2 text-center">
              <div
                className={dayCellClasses}
                // Show holiday details in a popup on click if it's a holiday and toggled on
                onClick={() => isHoliday && showHolidays && setSelectedHoliday(holidays[dateStr])}
                // Show tooltip on hover if it's a holiday and toggled on
                onMouseEnter={() => isHoliday && showHolidays && setHoveredHoliday(holidays[dateStr])}
                // Hide tooltip when mouse leaves
                onMouseLeave={() => setHoveredHoliday(null)}
              >
                {day}
              </div>

              {/* Conditional rendering for the hover tooltip */}
              {hoveredHoliday && hoveredHoliday === holidays[dateStr] && (
                <div className="absolute z-10 p-2 text-xs bg-gray-900 text-white rounded shadow-lg
                                -translate-x-1/2 left-1/2 mt-2 whitespace-nowrap border border-gray-700">
                  <strong className="block text-red-300">{hoveredHoliday.name}</strong>
                  <span className="text-gray-400">{hoveredHoliday.description}</span>
                </div>
              )}

              {/* Optional: Info icon for holidays (can be redundant if hover is primary) */}
              {isHoliday && showHolidays && (
                <Info
                  size={14}
                  className="absolute top-1 right-1 text-red-400 cursor-pointer"
                  onClick={() => setSelectedHoliday(holidays[dateStr])}
                />
              )}
            </td>
          );
          day++; // Move to the next day
        }
      }
      days.push(<tr key={`week-${i}`}>{week}</tr>); // Add the completed week row
    }
    return days; // Return all weeks/rows for the calendar tbody
  };

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 shadow-lg max-w-md mx-auto font-sans">
      {/* Calendar Header: Month/Year and navigation buttons */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-bold text-white">
          {currentDate.toLocaleDateString('default', { month: 'long', year: 'numeric' })}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={prevMonth}
            className="p-2 rounded-full hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextMonth}
            className="p-2 rounded-full hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* "Show Holidays" Toggle Switch */}
      <div className="flex items-center gap-2 mb-5">
        <label className="flex items-center cursor-pointer">
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only" // Hide native checkbox visually
              checked={showHolidays}
              onChange={() => setShowHolidays(!showHolidays)}
            />
            {/* Custom toggle switch styling */}
            <div className={`block w-12 h-6 rounded-full transition-colors duration-300 ${showHolidays ? 'bg-red-600' : 'bg-gray-700'}`}></div>
            <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-300 ${showHolidays ? 'transform translate-x-6' : ''}`}></div>
          </div>
          <div className="ml-3 text-base font-medium text-gray-300">Show Holidays</div>
        </label>
      </div>

      {/* Calendar Table */}
      <table className="w-full mb-4">
        <thead>
          <tr>
            {/* Day names (Sun, Mon, etc.) */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <th key={day} className="text-sm text-gray-400 p-2 font-semibold">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {renderCalendar()} {/* Render the calendar days */}
        </tbody>
      </table>

      {/* Holiday Details Pop-up (on click) */}
      {selectedHoliday && (
        <div className="mt-4 p-4 bg-gray-700 rounded-lg border border-gray-600 shadow-md">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-red-400 text-lg">{selectedHoliday.name}</h3>
              <p className="text-sm text-gray-300 mt-1">{selectedHoliday.description}</p>
            </div>
            {/* Close button for the pop-up */}
            <button
              onClick={() => setSelectedHoliday(null)}
              className="text-gray-400 hover:text-white text-xl p-1 -mt-1 -mr-1"
            >
              &times; {/* HTML entity for a multiplication sign / 'x' */}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarWithHolidays;