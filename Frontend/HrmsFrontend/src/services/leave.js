import axios from "../configurations/axiousSetup";


export const requestLeave  = async (Leave) => {
  try {
    const response = await axios.post('/', Department);
    console.log(response.data);
    return response.data;
  } catch (e) {
    console.error("Error creating Department:", e.response?.data || e.message);
    throw e;
  }
};

export const getLeaveBalance = async (employeeId) => {
  try {
    console.log("Calling leave balance API for ID:", employeeId);
    const response = await axios.get(`leave-balance/${employeeId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching LeaveBalance:", error);
    throw error;
  }
};
