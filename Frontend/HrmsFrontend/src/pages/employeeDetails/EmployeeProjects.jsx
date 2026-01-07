import { GetProjectsByid } from "../../services/attendanceService";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const EmployeeProjects = () => {
    const [employeeProjects, setEmployeeProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const {id} = useParams();
    useEffect(() => {
        const fetchEmployeeProjects = async () => {
            try {
                const response = await GetProjectsByid(id); // Assuming employeeId is 1
                console.log('Response from API:', response);
                
                let projectsData = [];

                if (response) {
                    if (Array.isArray(response)) {
                        // If the response is an array, map over it
                        projectsData = response.map(empProject => empProject.project);
                    } else {
                        // If the response is a single object, wrap it in an array and then map
                        projectsData = [response].map(empProject => empProject.project);
                    }
                }
                
                setEmployeeProjects(projectsData);

            } catch (err) {
                console.error("Failed to fetch projects:", err);
                setError("Failed to load projects.");
            } finally {
                setLoading(false);
            }
        };
        fetchEmployeeProjects();
    }, []); // Empty dependency array to run only once

    if (loading) {
        return <div className="text-white">Loading projects...</div>;
    }

    if (error) {
        return <div className="text-red-400">{error}</div>;
    }

    if (employeeProjects.length === 0) {
        return <div className="text-white">No projects assigned.</div>;
    }

    return (
        <div>
            <h2 className="text-2xl font-bold text-white mb-5">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {employeeProjects.map((project) => (
                    <div key={project.id} className="bg-gray-700/50 rounded-lg shadow-inner p-5 flex flex-col">
                        <h3 className="text-lg font-bold text-white mb-3">{project.name}</h3>
                        <p className="text-sm text-gray-400 mb-2">{project.description}</p>
                        <div className="space-y-2 text-sm text-gray-300 flex-grow">
                            <p>
                                <span className="font-medium text-gray-400">Manager ID:</span> {project.projectManagerId}
                            </p>
                            <p>
                                <span className="font-medium text-gray-400">Start Date:</span> {project.startDate}
                            </p>
                            <p>
                                <span className="font-medium text-gray-400">End Date:</span> {project.endDate}
                            </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-600">
                            <p className="text-xs text-gray-400 font-medium">Status</p>
                            <p className="text-sm font-semibold text-green-400">{project.status}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EmployeeProjects;