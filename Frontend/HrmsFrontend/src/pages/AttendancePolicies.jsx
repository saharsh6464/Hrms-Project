import React, { useState, useEffect } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { getDepartments } from "../services/departments";
import { getPolicy, CreatePolicy } from "../services/Policy";

const AttendancePolicies = () => {
  const [departments, setDepartments] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    department: { id: "" },
    policyType: "",
    workingDays: "mon-fri",
    minHoursPerDay: "",
  });

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const deptData = await getDepartments();
        setDepartments(deptData);

        const policyData = await getPolicy();
        setPolicies(policyData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const getDepartmentName = (id) =>
    departments.find((dept) => dept.id === id)?.name || "Unknown";

  const getWorkingDaysLabel = (policyValue) => {
    switch (policyValue) {
      case "mon-sun":
        return "Monday - Sunday";
      case "mon-sat":
        return "Monday - Saturday";
      case "mon-fri":
        return "Monday - Friday";
      default:
        return policyValue;
    }
  };

  // ✅ Safe optional chaining to avoid "Cannot read property id"
  const filteredPolicies = policies.filter((policy) =>
    getDepartmentName(policy.department?.id)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "department") {
      setFormData((prev) => ({
        ...prev,
        department: { id: Number(value) },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const openModal = (policy = null) => {
    if (policy) {
      setFormData({
        department: { id: policy.department?.id || "" },
        policyType: policy.policyType || "",
        workingDays: policy.workingDays || "mon-fri",
        minHoursPerDay: policy.minHoursPerDay || "",
      });
      setEditingId(policy.id);
    } else {
      setFormData({
        department: { id: "" },
        policyType: "",
        workingDays: "mon-fri",
        minHoursPerDay: "8",
      });
      setEditingId(null);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({
      department: { id: "" },
      policyType: "",
      workingDays: "mon-fri",
      minHoursPerDay: "",
    });
    setEditingId(null);
  };

  // ✅ Save to backend using CreatePolicy
  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await CreatePolicy(formData);
      const updatedPolicies = await getPolicy();
      setPolicies(updatedPolicies);
      closeModal();
    } catch (error) {
      console.error("Error saving policy:", error);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this policy?")) {
      setPolicies(policies.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="bg-gray-950 min-h-screen text-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Attendance Policies</h1>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-500 px-4 py-2 rounded"
        >
          <Plus size={18} /> Add Policy
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by department..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 w-full bg-gray-800 text-white border border-gray-700 p-3 rounded"
      />

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPolicies.map((policy) => (
          <div
            key={policy.id}
            className="bg-gray-900 border border-gray-800 rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold mb-2">
              {getDepartmentName(policy.department?.id)}
            </h2>
            <div className="text-gray-300 text-sm space-y-1">
              <p>
                <span className="text-gray-400 font-medium">Policy Type:</span>{" "}
                {policy.policyType}
              </p>
              <p>
                <span className="text-gray-400 font-medium">Working Days:</span>{" "}
                {getWorkingDaysLabel(policy.workingDays)}
              </p>
              <p>
                <span className="text-gray-400 font-medium">
                  Min Hours/Day:
                </span>{" "}
                {policy.minHoursPerDay}
              </p>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => openModal(policy)}
                className="text-blue-400 hover:text-blue-300"
              >
                <Pencil size={18} />
              </button>
              <button
                onClick={() => handleDelete(policy.id)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 w-full max-w-lg shadow-xl">
            <h2 className="text-2xl font-semibold mb-4 text-white">
              {editingId ? "Edit Policy" : "Add New Policy"}
            </h2>
            <form onSubmit={handleSave} className="space-y-4">
              {/* Department */}
              <select
                name="department"
                value={formData.department.id}
                onChange={handleChange}
                required
                className="w-full bg-gray-800 text-white p-2 rounded border border-gray-700"
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>

              {/* Policy Type */}
              <input
                type="text"
                name="policyType"
                placeholder="Policy Type (e.g., Full-Time)"
                value={formData.policyType}
                onChange={handleChange}
                required
                className="w-full bg-gray-800 text-white p-2 rounded border border-gray-700"
              />

              {/* Working Days */}
              <select
                name="workingDays"
                value={formData.workingDays}
                onChange={handleChange}
                required
                className="w-full bg-gray-800 text-white p-2 rounded border border-gray-700"
              >
                <option value="mon-fri">Monday - Friday</option>
                <option value="mon-sat">Monday - Saturday</option>
                <option value="mon-sun">Monday - Sunday</option>
              </select>

              {/* Min Hours */}
              <input
                type="number"
                name="minHoursPerDay"
                placeholder="Minimum Hours per Day"
                value={formData.minHoursPerDay}
                onChange={handleChange}
                required
                min="1"
                className="w-full bg-gray-800 text-white p-2 rounded border border-gray-700"
              />

              {/* Buttons */}
              <div className="flex justify-end gap-4 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-500 text-white py-2 px-4 rounded"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendancePolicies;
