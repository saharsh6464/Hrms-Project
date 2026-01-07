import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AddHoliday } from '../../services/Holiday';

export default function AddHolidayForm() {
  const navigate = useNavigate();
  const [holidayName, setHolidayName] = useState('');
  const [holidayDate, setHolidayDate] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();

    if (!holidayName.trim() || !holidayDate) {
      setError('Both name and date are required.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await AddHoliday({ holidayName: holidayName, date: holidayDate });
      navigate('/holidays');
    } catch (err) {
      setError('Failed to add holiday. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/holidays');
  };

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">Add Holiday</h2>

      <form onSubmit={handleSave} className="bg-gray-800 p-6 rounded-lg shadow">
        <div className="mb-4">
          <label className="block text-sm mb-1" htmlFor="holidayName">
            Holiday Name
          </label>
          <input
            id="holidayName"
            type="text"
            value={holidayName}
            onChange={(e) => {
              setHolidayName(e.target.value);
              setError('');
            }}
            className="w-full px-4 py-2 bg-gray-700 rounded text-white focus:outline-none"
            placeholder="e.g., Christmas Day"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-1" htmlFor="holidayDate">
            Date
          </label>
          <input
            id="holidayDate"
            type="date"
            value={holidayDate}
            onChange={(e) => {
              setHolidayDate(e.target.value);
              setError('');
            }}
            className="w-full px-4 py-2 bg-gray-700 rounded text-white focus:outline-none"
          />
        </div>

        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}

        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Holiday"}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
