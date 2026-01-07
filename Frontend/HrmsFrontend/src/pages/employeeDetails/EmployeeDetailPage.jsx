import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

// Import the provided components
import EmployeeAttendances from './EmployeeAttendances';
import EmployeeLeaves from './EmployeeLeaves';
import EmployeeProjects from './EmployeeProjects';

// Assuming you have a CSS file for styling, though Tailwind is primarily used here.
// import './EmployeeDetail.css';

function EmployeeDetailPage() {
    const { id } = useParams();
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('overview'); // Set default active tab to 'overview'

    useEffect(() => {
        const fetchEmployeeData = async () => {
            setLoading(true);
            try {
                // Mock Data - Aligned with the requested table schema and including related data
                const mockEmployees = {
                    1: {
                        id: 1,
                        name: "Brooklyn Simmons",
                        email: "brooklyn@example.com",
                        phone: "(723) 012-1234",
                        department: { id: 101, name: "HR Admin" }, // Nested object for Department
                        role: { id: 1, name: "Project Manager" }, // Nested object for Role
                        rfidTagId: "ABC123XYZ",
                        status: true, // true for active, false for inactive
                        gender: "Female",
                        maritalStatus: "Married", // As per your requested schema

                        // Related data for other tabs
                        attendances: [
                            { date: "July 01, 2025", checkIn: "09:00 AM", checkOut: "05:00 PM", workingStatus: "On Time" },
                            { date: "July 02, 2025", checkIn: "09:10 AM", checkOut: "05:00 PM", workingStatus: "Late" },
                            { date: "July 03, 2025", checkIn: "09:05 AM", checkOut: "05:10 PM", workingStatus: "On Time" },
                            { date: "July 04, 2025", checkIn: "09:00 AM", checkOut: "05:00 PM", workingStatus: "On Time" },
                            { date: "July 05, 2025", checkIn: "09:00 AM", checkOut: "05:00 PM", workingStatus: "On Time" },
                            { date: "July 08, 2025", checkIn: "09:00 AM", checkOut: "05:00 PM", workingStatus: "On Time" },
                            { date: "July 09, 2025", checkIn: "09:15 AM", checkOut: "05:00 PM", workingStatus: "Late" },
                            { date: "July 10, 2025", checkIn: "09:00 AM", checkOut: "05:00 PM", workingStatus: "On Time" },
                        ],
                        leaves: [
                            { id: 1, type: "Sick Leave", duration: "1 Day", startDate: "July 03, 2025", endDate: "July 03, 2025", reportingManager: "John Doe", status: "Approved" },
                            { id: 2, type: "Vacation", duration: "5 Days", startDate: "July 15, 2025", endDate: "July 19, 2025", reportingManager: "John Doe", status: "Approved" },
                            { id: 3, type: "Personal Leave", duration: "2 Days", startDate: "August 01, 2025", endDate: "August 02, 2025", reportingManager: "Jane Smith", status: "Pending" },
                        ],
                        projects: [
                            { id: 1, title: "Antigone - Christmas Phase", manager: "Jacob", startDate: "Feb 10, 2025", endDate: "Apr 10, 2025" },
                            { id: 2, title: "HRForce - Development Project", manager: "Olivia", startDate: "April 01, 2025", endDate: "Oct 20, 2025" },
                            { id: 3, title: "Apollo - Marketing Campaign", manager: "Liam", startDate: "June 01, 2025", endDate: "Sept 30, 2025" },
                        ]
                    },
                };
                const data = mockEmployees[id];

                if (data) {
                    setEmployee(data);
                } else {
                    setError("Employee not found.");
                }
            } catch (err) {
                setError("Failed to fetch employee data.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchEmployeeData();
    }, [id]);

    // Helper function to render a detail item
    const DetailItem = ({ label, value }) => (
        <div className="flex flex-col">
            <p className="text-sm font-semibold text-gray-400 mb-1">{label}</p>
            <p className="text-base text-gray-200 font-medium">{value}</p>
        </div>
    );

    const renderTabContent = () => {
        if (!employee) return null;

        switch (activeTab) {
            case 'overview':
                return (
                    <div className="bg-gray-700 rounded-xl shadow-inner p-6">
                        <h2 className="text-2xl font-bold text-white mb-5">Employee Overview</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            <DetailItem label="Employee ID" value={employee.id} />
                            <DetailItem label="Full Name" value={employee.name} />
                            <DetailItem label="Email Address" value={employee.email} />
                            <DetailItem label="Phone Number" value={employee.phone} />
                            <DetailItem label="Department" value={employee.department.name} />
                            <DetailItem label="Role" value={employee.role.name} />
                            <DetailItem label="RFID Tag ID" value={employee.rfidTagId} />
                            <DetailItem label="Status" value={employee.status ? 'Active' : 'Inactive'} />
                            <DetailItem label="Gender" value={employee.gender} />
                            <DetailItem label="Marital Status" value={employee.maritalStatus} />
                        </div>
                    </div>
                );

            case 'attendance':
                // Render the EmployeeAttendances component
                return <EmployeeAttendances attendances={employee.attendances} />;
            case 'leaves':
                // Render the EmployeeLeaves component
                return <EmployeeLeaves leaves={employee.leaves} />;
            case 'projects':
                // Render the EmployeeProjects component
                return <EmployeeProjects projects={employee.projects} />;
            case 'accountAccess':
                return (
                    <div className="bg-gray-800 rounded-lg shadow-lg p-6">
                        <h2 className="text-2xl font-bold text-white mb-5">Account Access</h2>
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1">Username</label>
                                <input
                                    type="text"
                                    id="username"
                                    className="block w-full rounded-md border-gray-700 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-700 text-white sm:text-sm p-2"
                                    defaultValue={employee.email}
                                    readOnly
                                />
                            </div>
                            <div>
                                <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-1">Role</label>
                                <select
                                    id="role"
                                    className="block w-full rounded-md border-gray-700 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-700 text-white sm:text-sm p-2"
                                    defaultValue={employee.role.name}
                                >
                                    <option>Employee</option>
                                    <option>Manager</option>
                                    <option>HR Admin</option>
                                    <option>Project Manager</option>
                                </select>
                            </div>
                            <button className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-md">
                                Update Access
                            </button>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6 font-sans">
                <div className="flex flex-col items-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-4"></div>
                    <p className="text-lg text-gray-300">Loading employee data...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6 font-sans">
                <div className="bg-red-900 border-l-4 border-red-500 text-red-200 p-6 rounded-lg shadow-md" role="alert">
                    <p className="font-bold text-xl mb-2">Error</p>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    if (!employee) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6 font-sans">
                <div className="bg-gray-800 rounded-lg shadow-lg p-6 text-center">
                    <p className="text-gray-300 text-lg">No employee data available.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-950 font-sans antialiased">
            {/* Main Content */}
            <main className="w-full px-4 py-8">
                {/* Employee Header */}
                <section className="bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-6">
                    <div className="p-6 flex flex-col md:flex-row md:flex-wrap items-start md:items-center justify-between">
                        <div className="flex items-center space-x-5 mb-4 md:mb-0 flex-grow min-w-0">
                            <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden ring-4 ring-gray-600">
                                <img
                                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=random&size=128`}
                                    alt={employee.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <h1 className="text-3xl font-extrabold text-white">{employee.name}</h1>
                                <p className="text-lg text-gray-300">
                                    {employee.role.name} • {employee.department.name}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-3 flex-shrink-0">
                            <button className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                                Edit Profile
                            </button>
                            <button className="px-5 py-2 border border-gray-700 text-gray-200 rounded-md hover:bg-gray-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-600">
                                Export Data
                            </button>
                        </div>
                    </div>
                </section>

                {/* Tabs */}
                <div className="border-b border-gray-700 mb-6">
                    <nav className="-mb-px flex flex-wrap sm:flex-nowrap space-x-4 sm:space-x-8 overflow-x-auto">
                        {[
                            { id: 'overview', name: 'Overview' },
                            { id: 'attendance', name: 'Attendance' },
                            { id: 'leaves', name: 'Leaves' },
                            { id: 'projects', name: 'Projects' },
                            { id: 'accountAccess', name: 'Account Access' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`whitespace-nowrap py-3 px-4 border-b-2 font-medium text-base rounded-t-lg transition-colors duration-200 ease-in-out
                                    ${activeTab === tab.id
                                        ? 'border-blue-500 text-blue-400 bg-gray-700'
                                        : 'border-transparent text-gray-300 hover:text-gray-200 hover:border-gray-500'
                                    }`}
                            >
                                {tab.name}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Tab Content */}
                <section className="bg-gray-800 rounded-xl shadow-lg p-6">
                    {renderTabContent()}
                </section>
            </main>
        </div>
    );
}

export default EmployeeDetailPage;
