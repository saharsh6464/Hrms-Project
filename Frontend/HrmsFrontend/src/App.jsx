import React from "react";
import { Routes, Route } from "react-router-dom";
import "./index.css";
import MainLayout from "./layouts/MainLayout";
import Employees from "./pages/Employees";
import AddEmployeeForm from "./components/employees/AddEmployeeForm";
import EmployeeDetails from "./pages/EmployeeDetails";
import Departments from "./pages/Departments";
import AddDepartmentForm from "./components/departments/AddDepartmentForm";
import AttendanceLogs from "./pages/AttendanceLogs";
import AttendanceSummary from "./pages/AttendanceSummary";
import LeaveRequests from "./pages/leaves/LeaveRequests";
import ApplyLeave from "./pages/leaves/ApplyLeave";
import AttendancePolicies from "./pages/AttendancePolicies";
import LeaveBalance from "./pages/leaves/LeaveBalance";
import Roles from "./pages/Roles/Roles";
import AddRoleForm from "./pages/Roles/AddRoleForm";
import Holidays from "./pages/HolidaysMain/Holidays";
import AddHolidayForm from "./pages/HolidaysMain/AddHolidayForm";
import EmployeeDetailPage from "./pages/employeeDetails/EmployeeDetailPage";
import Dummy from "./pages/dummy";
import EmployeeDetailWrapper from "./pages/employeeDetails/EmployeeDetailWrapper";
import EmployeeProvider from "./context/EmployeeContext";
import Projects from "./pages/projects";
import Login from "./pages/login"; // Add this import at the top
import PrivateRoute from "./components/PrivateRoute";
import AdminHrRoute from "./components/adminHrRoutes";
import EmployeeOffDays from "./pages/EmployeeOffDays";
import AddEmployeeOffDaysForm from "./pages/AddEmployeeOffDaysForm";

function App() {
  return (
    <EmployeeProvider>
      <Routes>
        {/* Public route for login */}
        <Route path="/login" element={<Login />} />
        {/* All protected routes go inside PrivateRoute */}
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<MainLayout />}>
            {/* <Route index element={<Dashboard />} /> */}
             <Route element={<AdminHrRoute />}>
             <Route path="employees/add" element={<AddEmployeeForm />} />
             <Route path="employeesDetails" element={<EmployeeDetails />} />
             <Route path="/Policy" element={<AttendancePolicies />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/leave-requests" element={<LeaveRequests />} />
            <Route path="departments/add" element={<AddDepartmentForm />} />
            <Route path="/roles/add" element={<AddRoleForm />} />
            <Route path="employees" element={<Employees />} />
            <Route path="/holidays/add" element={<AddHolidayForm />} />
           <Route path="departments" element={<Departments />} />
            <Route path="off-days/add" element={<AddEmployeeOffDaysForm />} />
            <Route path="/roles" element={<Roles />} />
             </Route>
             <Route path="/employee-off" element={<EmployeeOffDays />} />
            <Route path="/leave-balance" element={<LeaveBalance />} />
            <Route path="/apply-leave" element={<ApplyLeave />} />
            <Route path="/AttendanceLogs" element={<AttendanceLogs />} />
            <Route path="/Attendance" element={<AttendanceSummary />} />
            <Route path="/holidays" element={<Holidays />} />
            <Route path="/dummyData" element={<Dummy />} />
            <Route path="/employees/:id" element={<EmployeeDetailWrapper />}/>
          </Route>
        </Route>
      </Routes>
    </EmployeeProvider>
  );
}

export default App;
