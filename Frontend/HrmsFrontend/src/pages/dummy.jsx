import React from "react";
import { useState, useEffect } from "react";
import {FetchEmployees,FetchEmployeebyId} from "../services/employeeService";
export default function DummyPage() {

  const [employees, SetEmployees] = useState(null);

  useEffect(() => {
    const getAllEmployees = async () => {
      try {
        const response = await FetchEmployees();
        SetEmployees(response);
        // console.log("response is :" + response);
      } catch (e) {
        console.log(e);
      }
    };
    getAllEmployees();
  }, []);

  useEffect(() =>{
    const fetchById = async () =>{
        const response = await FetchEmployeebyId(1);
    }

    fetchById();
  },[])

  console.log(employees);
  return (
    <div>
      <h1>Employees</h1>
      {employees ? (
        <ul>
          {employees.map((emp) => (
            <li key={emp.id}>{emp.name}</li>
          ))}
        </ul>
      ) : (
        <p>Loading employees...</p>
      )}
    </div>
  );
}
