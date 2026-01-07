// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { CreateRole } from '../../services/role';
// export default function AddRoleForm() {
//   const navigate = useNavigate();
//   const [roleName, setRoleName] = useState('');
//   const [error, setError] = useState('');

//   const handleSave = (e) => {
//     e.preventDefault();
//     if (!roleName.trim()) {
//       setError('Role name is required');
//       return;
//     }

//     // Simulate saving
//     console.log('Saving role:', roleName);
//     navigate('/roles');
//   };

//   const handleCancel = () => {
//     navigate('/roles');
//   };

//   return (
//     <div className="p-6 text-white">
//       <h2 className="text-2xl font-bold mb-4">Add Role</h2>

//       <form onSubmit={handleSave} className="bg-gray-800 p-6 rounded-lg shadow">
//         <div className="mb-4">
//           <label className="block text-sm mb-1" htmlFor="roleName">
//             Role Name
//           </label>
//           <input
//             id="roleName"
//             type="text"
//             value={roleName}
//             onChange={(e) => {
//               setRoleName(e.target.value);
//               setError('');
//             }}
//             className="w-full px-4 py-2 bg-gray-700 rounded text-white focus:outline-none"
//             placeholder="e.g., Intern, Admin"
//           />
//           {error && <p className="text-red-500 mt-1 text-sm">{error}</p>}
//         </div>

//         <div className="flex gap-4">
//           <button
//             type="submit"
//             className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
//           >
//             Save Role
//           </button>
//           <button
//             type="button"
//             onClick={handleCancel}
//             className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
//           >
//             Cancel
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreateRole } from '../../services/role';

export default function AddRoleForm() {
  const navigate = useNavigate();
  const [roleName, setRoleName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();

    if (!roleName.trim()) {
      setError('Role name is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Assuming CreateRole expects an object like { name: 'Admin' }
      await CreateRole({ name: roleName });

      // Redirect back to roles list
      navigate('/roles');
    } catch (err) {
      console.error('Error saving role:', err);
      setError('Failed to save role. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/roles');
  };

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">Add Role</h2>

      <form onSubmit={handleSave} className="bg-gray-800 p-6 rounded-lg shadow">
        <div className="mb-4">
          <label className="block text-sm mb-1" htmlFor="roleName">
            Role Name
          </label>
          <input
            id="roleName"
            type="text"
            value={roleName}
            onChange={(e) => {
              setRoleName(e.target.value);
              setError('');
            }}
            className="w-full px-4 py-2 bg-gray-700 rounded text-white focus:outline-none"
            placeholder="e.g., Intern, Admin"
            disabled={loading}
          />
          {error && <p className="text-red-500 mt-1 text-sm">{error}</p>}
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Role'}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
