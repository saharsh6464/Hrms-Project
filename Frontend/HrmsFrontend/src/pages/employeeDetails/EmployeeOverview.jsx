import React, { useState, useEffect ,useContext} from 'react';
import { fetchPersonalDetails } from '../../services/employeeService';
import { EmployeeContext } from '../../context/EmployeeContext';
const DetailItem = ({ label, value }) => (
    <div className="flex flex-col">
        <p className="text-sm font-semibold text-gray-400 mb-1">{label}</p>
        <p className="text-base text-gray-200 font-medium">{value ?? '—'}</p>
    </div>
);

const EmployeeOverview = () => {
    const {employee,setEmployeeDetails} = useContext(EmployeeContext);
 


    if (!employee) return <p className="text-white">Loading...</p>;

    return (
        <div className="bg-gray-700/50 rounded-xl shadow-inner p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Employee Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
                <DetailItem label="Employee ID" value={employee.id} />
                <DetailItem label="Full Name" value={employee.name} />
                <DetailItem label="Email Address" value={employee.email} />
                <DetailItem label="Phone Number" value={employee.phone} />
                <DetailItem label="Department" value={employee.department?.name} />
                <DetailItem label="Role" value={employee.role?.name} />
                <DetailItem label="RFID Tag ID" value={employee.rfidTagId} />
                <DetailItem label="Status" value={employee.status ? 'Active' : 'Inactive'} />
                <DetailItem label="Gender" value={employee.gender} />
                <DetailItem 
                    label="Joining Date" 
                    value={new Date(employee.joiningDate).toLocaleDateString()} 
                />
            </div>
        </div>
    );
};

export default EmployeeOverview;
