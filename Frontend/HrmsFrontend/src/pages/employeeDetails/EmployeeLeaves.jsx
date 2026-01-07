import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GetLeavesByEmployeeId } from "../../services/LeaveRequest";

const EmployeeLeaves = () => {
    const { id } = useParams(); // Get employee ID from route
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaves = async () => {
            try {
                if (!id) return; // Skip if no ID in route

                const response = await GetLeavesByEmployeeId(id);

                // Map API response to UI-friendly format
                const mappedLeaves = response.map((leave, index) => ({
                    id: `L${index + 1}`,
                    type: leave.leaveType,
                    duration: getDuration(leave.startDate, leave.endDate),
                    startDate: leave.startDate,
                    endDate: leave.endDate,
                    reportingManager: `Manager #${leave.approverId}`, // Replace with actual name if available
                    status: formatStatus(leave.status)
                }));

                setLeaves(mappedLeaves);
            } catch (error) {
                console.error("Error fetching leaves:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchLeaves();
    }, [id]);

    // Helper functions
    const formatStatus = (status) => {
        if (!status) return "Unknown";
        return status.charAt(0) + status.slice(1).toLowerCase();
    };

    const getDuration = (start, end) => {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const diffDays = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
        return `${diffDays} Day${diffDays > 1 ? "s" : ""}`;
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-white mb-5">Leaves</h2>

            {loading ? (
                <p className="text-gray-300">Loading...</p>
            ) : leaves.length === 0 ? (
                <p className="text-gray-300">No leaves found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-700">
                        <thead className="bg-gray-700/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider rounded-tl-lg">Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Duration</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Start Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">End Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Manager</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider rounded-tr-lg">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-gray-800 divide-y divide-gray-700">
                            {leaves.map((leave) => (
                                <tr key={leave.id} className="hover:bg-gray-700/50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">{leave.type}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{leave.duration}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{leave.startDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{leave.endDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{leave.reportingManager}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span
                                            className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                leave.status === "Approved"
                                                    ? "bg-green-800 text-green-100"
                                                    : leave.status === "Pending"
                                                    ? "bg-yellow-800 text-yellow-100"
                                                    : "bg-red-800 text-red-100"
                                            }`}
                                        >
                                            {leave.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default EmployeeLeaves;
