// import { useState, useEffect } from 'react';
// import { getRoles } from '../../services/role';
// import { getDepartments } from '../../services/departments';

// export default function ProfessionalInfoForm({ Data, SetData, onBack, onSubmit }) {
//   const [roles, setRoles] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Fetch roles and departments when the component mounts
//     Promise.all([getRoles(), getDepartments()])
//       .then(([rolesData, departmentsData]) => {
//         setRoles(rolesData);
//         setDepartments(departmentsData);
//       })
//       .catch((err) => {
//         console.error("Error fetching roles/departments:", err);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return <p className="text-gray-400">Loading professional info...</p>;
//   }

//   return (
//     <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
//       {/* Department Dropdown */}
//       <select
//         className="input"
//         value={Data.department_id || ''}
//         onChange={(e) =>
//           SetData({
//             ...Data,
//             department_id: e.target.value ? parseInt(e.target.value) : null
//           })
//         }
//       >
//         <option value="">Select Department</option>
//         {departments.map((dept) => (
//           <option key={dept.id} value={dept.id}>
//             {dept.name}
//           </option>
//         ))}
//       </select>

//       {/* Role Dropdown */}
//       <select
//         className="input"
//         value={Data.role_id || ''}
//         onChange={(e) =>
//           SetData({
//             ...Data,
//             role_id: e.target.value ? parseInt(e.target.value) : null
//           })
//         }
//       >
//         <option value="">Select Role</option>
//         {roles.map((role) => (
//           <option key={role.id} value={role.id}>
//             {role.name}
//           </option>
//         ))}
//       </select>

//       {/* Joining Date */}
//       <div className="flex flex-col">
//         <label htmlFor="joiningDate" className="text-gray-400 text-sm mb-1">
//           Joining Date
//         </label>
//         <input
//           id="joiningDate"
//           className="input"
//           type="date"
//           value={Data.JoiningDate}
//           onChange={(e) => SetData({ ...Data, JoiningDate: e.target.value })}
//         />
//       </div>

//       {/* Status Dropdown */}
//       <select
//         className="input"
//         value={String(Data.status)}
//         onChange={(e) =>
//           SetData({ ...Data, status: e.target.value === 'true' })
//         }
//       >
//         <option value="true">Active</option>
//         <option value="false">Inactive</option>
//       </select>

//       {/* Action Buttons */}
//       <div className="col-span-1 md:col-span-2 flex justify-between mt-4">
//         <button
//           type="button"
//           onClick={onBack}
//           className="btn bg-gray-600 hover:bg-gray-700"
//         >
//           Back
//         </button>
//         <button
//           type="submit"
//           className="btn bg-purple-600 hover:bg-purple-700"
//         >
//           Submit
//         </button>
//       </div>
//     </form>
//   );
// }
import { useState, useEffect } from 'react';
import { getRoles } from '../../services/role';
import { getDepartments } from '../../services/departments';

export default function ProfessionalInfoForm({ Data, SetData, onBack, onSubmit }) {
  const [roles, setRoles] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch roles and departments when the component mounts
    Promise.all([getRoles(), getDepartments()])
      .then(([rolesData, departmentsData]) => {
        setRoles(rolesData);
        setDepartments(departmentsData);
      })
      .catch((err) => {
        console.error("Error fetching roles/departments:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-gray-400">Loading professional info...</p>;
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Department Dropdown */}
      <select
        className="input"
        value={Data.department_id || ''}
        onChange={(e) =>
          SetData({
            ...Data,
            department_id: e.target.value ? parseInt(e.target.value) : null
          })
        }
      >
        <option value="">Select Department</option>
        {departments.map((dept) => (
          <option key={dept.id} value={dept.id}>
            {dept.name}
          </option>
        ))}
      </select>

      {/* Role Dropdown */}
      <select
        className="input"
        value={Data.role_id || ''}
        onChange={(e) =>
          SetData({
            ...Data,
            role_id: e.target.value ? parseInt(e.target.value) : null
          })
        }
      >
        <option value="">Select Role</option>
        {roles.map((role) => (
          <option key={role.id} value={role.id}>
            {role.name}
          </option>
        ))}
      </select>

      {/* Joining Date */}
      <div className="flex flex-col">
        <label htmlFor="joiningDate" className="text-gray-400 text-sm mb-1">
          Joining Date
        </label>
        <input
          id="joiningDate"
          className="input"
          type="date"
          value={Data.JoiningDate}
          onChange={(e) => SetData({ ...Data, JoiningDate: e.target.value })}
        />
      </div>

      {/* Status Dropdown */}
      <select
        className="input"
        value={String(Data.status)}
        onChange={(e) =>
          SetData({ ...Data, status: e.target.value === 'true' })
        }
      >
        <option value="true">Active</option>
        <option value="false">Inactive</option>
      </select>

      {/* Username */}
      <div className="flex flex-col">
        <label htmlFor="username" className="text-gray-400 text-sm mb-1">
          Username
        </label>
        <input
          id="username"
          className="input"
          type="text"
          placeholder="Enter username"
          value={Data.username}
          onChange={(e) => SetData({ ...Data, username: e.target.value })}
          required
        />
      </div>

      {/* Password */}
      <div className="flex flex-col">
        <label htmlFor="password" className="text-gray-400 text-sm mb-1">
          Password
        </label>
        <input
          id="password"
          className="input"
          type="password"
          placeholder="Enter password"
          value={Data.password}
          onChange={(e) => SetData({ ...Data, password: e.target.value })}
          required
        />
      </div>

      {/* Action Buttons */}
      <div className="col-span-1 md:col-span-2 flex justify-between mt-4">
        <button
          type="button"
          onClick={onBack}
          className="btn bg-gray-600 hover:bg-gray-700"
        >
          Back
        </button>
        <button
          type="submit"
          className="btn bg-purple-600 hover:bg-purple-700"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
