import React, { useState, useEffect } from "react";
import { Clock, CheckCircle, Plus } from "lucide-react";
import { getAllProjects } from "../services/attendanceService";
// import { addProject } from "../services/attendanceService";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Changed keys to camelCase to match new data structure
  const initialFormData = {
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    status: "active",
    departmentId: "",
    projectManagerId: "",
  };
  const [formData, setFormData] = useState(initialFormData);
  
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Simulating the API call with the data you provided
        // In a real app, this would be: const data = await getAllProjects();
        const data = [
            { id: 1, name: "E-commerce Platform Relaunch", description: "A complete redesign...", startDate: "2025-07-31", endDate: "2025-12-31", status: "active", departmentId: 101, projectManagerId: 201 },
            { id: 2, name: "Internal HR System Upgrade", description: "Upgrading the legacy...", startDate: "2025-07-31", endDate: "2025-09-30", status: "active", departmentId: 102, projectManagerId: 203 },
            { id: 3, name: "Mobile Banking App V2", description: "Developing a new version...", startDate: "2025-07-31", endDate: "2025-08-15", status: "active", departmentId: 103, projectManagerId: 204 },
            { id: 4, name: "Data Analytics Dashboard", description: "Creating an interactive...", startDate: "2025-07-31", endDate: "2025-11-20", status: "active", departmentId: 104, projectManagerId: 202 },
            { id: 5, name: "Cloud Infrastructure Migration", description: "Migrating all on-premise...", startDate: "2025-07-31", endDate: "2024-12-15", status: "active", departmentId: 105, projectManagerId: 201 }
        ];
        setProjects(data);
      } catch (err) {
        setError(err.message || "Failed to fetch projects.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statusBadge = (status) => {
    if (status === "active") {
      return (
        <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-green-800 text-green-200 rounded-full">
          <Clock size={14} className="mr-1" /> Active
        </span>
      );
    } else if (status === "completed") {
      return (
        <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-800 text-blue-200 rounded-full">
          <CheckCircle size={14} className="mr-1" /> Completed
        </span>
      );
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    try {
      const newProject = {
        ...formData,
        id: projects.length + 1,
      };
      setProjects([...projects, newProject]);
      setFormData(initialFormData);
      setShowModal(false);
    } catch (err) {
      console.error("Failed to add project:", err);
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-white">Loading projects...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="relative p-6 bg-gray-950 min-h-screen text-white">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Projects</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <Plus size={16} /> Add Project
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by project name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-gray-800 text-white p-3 rounded-md border border-gray-700"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">
                {project.name}
              </h2>
              {statusBadge(project.status)}
            </div>
            <p className="text-gray-400 text-sm mb-4">{project.description}</p>
            <div className="text-sm text-gray-300 space-y-1">
              <p>
                <span className="font-medium text-gray-400">Start:</span>{" "}
                {/* Changed to camelCase */}
                {project.startDate}
              </p>
              <p>
                <span className="font-medium text-gray-400">End:</span>{" "}
                {/* Changed to camelCase */}
                {project.endDate}
              </p>
              <p>
                <span className="font-medium text-gray-400">Dept ID:</span>{" "}
                {/* Changed to camelCase */}
                {project.departmentId}
              </p>
              <p>
                <span className="font-medium text-gray-400">Manager ID:</span>{" "}
                {/* Changed to camelCase */}
                {project.projectManagerId}
              </p>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 w-full max-w-xl shadow-xl">
            <h2 className="text-2xl font-semibold mb-4 text-white">Add New Project</h2>
            <form onSubmit={handleAddProject} className="space-y-4">
              <input type="text" name="name" placeholder="Project Name" value={formData.name} onChange={handleChange} required className="w-full bg-gray-800 text-white p-2 rounded border border-gray-700" />
              <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required className="w-full bg-gray-800 text-white p-2 rounded border border-gray-700 h-24" />
              <div className="flex gap-4">
                {/* Changed name attribute to camelCase */}
                <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required className="flex-1 bg-gray-800 text-white p-2 rounded border border-gray-700" />
                {/* Changed name attribute to camelCase */}
                <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} className="flex-1 bg-gray-800 text-white p-2 rounded border border-gray-700" />
              </div>
              <select name="status" value={formData.status} onChange={handleChange} className="w-full bg-gray-800 text-white p-2 rounded border border-gray-700">
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
              {/* Changed name attribute to camelCase */}
              <input type="number" name="departmentId" placeholder="Department ID" value={formData.departmentId} onChange={handleChange} required className="w-full bg-gray-800 text-white p-2 rounded border border-gray-700" />
              {/* Changed name attribute to camelCase */}
              <input type="number" name="projectManagerId" placeholder="Project Manager ID" value={formData.projectManagerId} onChange={handleChange} required className="w-full bg-gray-800 text-white p-2 rounded border border-gray-700" />
              <div className="flex justify-end gap-4 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded">Cancel</button>
                <button type="submit" className="bg-green-600 hover:bg-green-500 text-white py-2 px-4 rounded">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;