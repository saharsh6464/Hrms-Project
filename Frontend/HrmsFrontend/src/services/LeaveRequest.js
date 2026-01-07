import axios from "../configurations/axiousSetup";

const LEAVE_REQUESTS_BASE = "/leave-requests";


export async function approveLeaveRequest(requestId, approverId) {
  const response = await axios.patch(
    `${LEAVE_REQUESTS_BASE}/${requestId}/approve`,
    null,
    { params: { approverId } }
  );
  return response.data;
}

export async function rejectLeaveRequest(requestId, approverId) {
  const response = await axios.patch(
    `${LEAVE_REQUESTS_BASE}/${requestId}/reject`,
    null,
    { params: { approverId } }
  );
  return response.data;
}
export const getLeaveReq  = async () => {
  try {
    const response = await axios.get(`/leave-requests`);
    console.log(response.data);
    return response.data;
  } catch (e) {
    console.error("Error In Fetch Leave Requests:", e.response?.data || e.message);
    throw e;
  }
};

export const postLeaveReq =  async (leave) =>{
  try{
    const response = await axios.post(`/leave-requests`,leave);
    return response.data;
  }
  catch(e){
    console.log("Error in Creating a Leave Request", e);
    throw e;
  }
}

  export const GetLeavesByEmployeeId = async (id) => {
      try {
          const response = await axios.get(`/leave-requests/employee/${id}`);
          return response.data;
      } catch (e) {
          console.log("Error Occurred fetching By id", e);
          throw e; // correctly rethrow the caught error
      }
  };