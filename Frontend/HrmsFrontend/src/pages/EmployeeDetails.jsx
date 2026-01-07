import { Link } from "react-router-dom";



const mockEmployees = [
  { id: 1, name: "Alice Johnsons", department: "HR", role: "Manager" },
  { id: 2, name: "Bob Smith", department: "Engineering", role: "Developer" },
  { id: 3, name: "Charlie Brown", department: "Sales", role: "Sales Lead" },
];

const Employees = () => {

  const{ employee, setEmployee } = useContext(EmployeeTabContext);

  return (
    <div className="text-white">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">All Employees</h1>
        <Link
          to="/employees/add"
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
        >
          Add Employee
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-800 rounded-lg">
          <thead>
            <tr className="text-left border-b border-gray-600">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Department</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockEmployees.map((emp) => (
              <tr key={emp.id} className="hover:bg-gray-700">
                <td className="px-4 py-2">{emp.id}</td>
                <td className="px-4 py-2">{emp.name}</td>
                <td className="px-4 py-2">{emp.department}</td>
                <td className="px-4 py-2">{emp.role}</td>
                <td className="px-4 py-2">
                  <Link
                    to={`/employees/${emp.id}`}
                    className="text-indigo-400 hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Employees;