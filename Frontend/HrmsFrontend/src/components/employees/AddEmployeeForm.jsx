// FILE: src/components/AddEmployeeForm.js

import { useState } from 'react';
import PersonalInfoForm from './PersonalInfoForm';
import ProfessionalInfoForm from './ProfessionalInfoForm';
import { CreateEmployee } from '../../services/employeeService'; 

export default function AddEmployeeForm() {
  const [step, setStep] = useState(1);
  
  const initialDataState = {
    name: '',
    email: '',
    phone: '',
    gender: '',
    rfidTagId: '',
    department_id: null,
    role_id: null,
    JoiningDate: '',
    status: true, 
username: '',
    password: '',
  };

  const [Data, SetData] = useState(initialDataState);

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);

  // --- THIS IS THE UPDATED FUNCTION ---
// --- THIS IS THE UPDATED FUNCTION ---
const handleSubmit = (e) => {
  e.preventDefault();

  // 1. Create the payload with the structure your backend expects.
  const payload = {
    name: Data.name,
    email: Data.email,
    phone: Data.phone,
    gender: Data.gender,
    rfidTagId: Data.rfidTagId,
    JoiningDate: Data.JoiningDate,
    status: Data.status,

    // ✅ FIX: include username & password
    username: Data.username,
    password: Data.password,

    // 2. Transform the flat IDs into nested objects.
    department: { id: Data.department_id },
    role: { id: Data.role_id }
  };

  console.log("Final payload being sent to API:", payload);
  
  // 3. Send the correctly structured payload to your API.
  CreateEmployee(payload)
    .then(response => {
      console.log("Employee created successfully:", response);
      alert("Form Submitted Successfully!");
      SetData(initialDataState);
      setStep(1); 
    })
    .catch(error => {
      console.error("Error submitting form:", error);
      alert("An error occurred. Please check the console and try again.");
    });
};


  return (
    <div className="p-6 max-w-4xl mx-auto bg-gray-800 rounded-lg shadow-md">
      <div className="flex gap-4 border-b border-gray-700 mb-6">
        <button
          onClick={() => setStep(1)}
          className={`pb-2 transition-colors duration-300 ${step === 1 ? 'border-b-2 border-purple-500 text-white' : 'text-gray-400 hover:text-white'}`}
        >
          1. Personal Details
        </button>
        <button
          onClick={() => setStep(2)}
          className={`pb-2 transition-colors duration-300 ${step === 2 ? 'border-b-2 border-purple-500 text-white' : 'text-gray-400 hover:text-white'}`}
        >
          2. Professional Details
        </button>
      </div>

      {step === 1 && (
        <PersonalInfoForm
          Data={Data}
          SetData={SetData}
          onNext={handleNext}
        />
      )}

      {step === 2 && (
        <ProfessionalInfoForm
          Data={Data}
          SetData={SetData}
          onBack={handleBack}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
