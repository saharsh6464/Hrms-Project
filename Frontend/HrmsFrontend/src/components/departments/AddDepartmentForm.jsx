import { useState } from 'react';
import { CreateDepartment } from '../../services/departments';
export default function AddDepartmentForm() {
  const [step, setStep] = useState(1);
  const [departmentData, setDepartmentData] = useState({
    name: '',
    headOfDepartment: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // API call
      await CreateDepartment(departmentData);

      alert("Department submitted successfully!");

      // Reset form
      setDepartmentData({ name: '', headOfDepartment: '' });
      setStep(1);
    } catch (error) {
      console.error("Error submitting department:", error);
      alert("Failed to submit department.");
    }
  };

  return (
    <div className="p-6">
      <div className="flex gap-4 border-b mb-6">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={`pb-2 ${step === 1 ? 'border-b-2 border-purple-500 text-white' : 'text-gray-400'}`}
        >
          Department Info
        </button>
        <button
          type="button"
          onClick={() => setStep(2)}
          className={`pb-2 ${step === 2 ? 'border-b-2 border-purple-500 text-white' : 'text-gray-400'}`}
        >
          Department Head
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {step === 1 && (
          <>
            <input
              className="input"
              placeholder="Department Name"
              value={departmentData.name}
              onChange={(e) => setDepartmentData({ ...departmentData, name: e.target.value })}
              required
            />
            <div className="col-span-2 text-right">
              <button type="button" onClick={() => setStep(2)} className="btn bg-purple-600">
                Next
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <input
              className="input"
              placeholder="Department Head"
              value={departmentData.headOfDepartment}
              onChange={(e) => setDepartmentData({ ...departmentData, headOfDepartment: e.target.value })}
              required
            />
            <div className="col-span-2 flex justify-between">
              <button type="button" onClick={() => setStep(1)} className="btn bg-gray-600">
                Back
              </button>
              <button type="submit" className="btn bg-purple-600">
                Submit
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
