import React, { createContext, useState, useEffect } from 'react';
export const EmployeeContext = createContext();

const EmployeeProvider = ({ children }) => {
    const [employee, setEmployeeDetails] = useState(null);
    const [role, setRole] = useState("");

    useEffect(() => {
        const userDataStr = sessionStorage.getItem("userData");
        if (userDataStr) {
            try {
                const userData = JSON.parse(userDataStr);
                if (userData.role) {
                    setRole(userData.role);
                }
            } catch {
                setRole("");
            }
        }
    }, []);

    return (
        <EmployeeContext.Provider value={{ employee, setEmployeeDetails, role, setRole }}>
            {children}
        </EmployeeContext.Provider>
    );
};

export default EmployeeProvider;