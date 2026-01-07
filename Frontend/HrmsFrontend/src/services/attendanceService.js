import axios from "../configurations/axiousSetup"


export const getAttendanceByid = async(id) =>{
    try{
        const response = await axios.get(`/attendance/employee/${id}`);
        console.log(response.data);
        return response.data;
    }catch(e){
          console.error("Error fetching attendance:", e.response?.data || e.message);
        throw e;
    }
}

export const getAttendanceLogs = async() =>{
    try{
        const response = await axios.get(`attendance-logs`);
        console.log(response.data);
        return response.data;
    }catch(e){
          console.error("Error fetching Attendance-Logs:", e.response?.data || e.message);
        throw e;
    }
}

export const getAttendanceLogsById = async(id) =>{
    try{
        const response = await axios.get(`attendance-logs/employee/${id}`);
        console.log(response.data);
        return response.data;
    }catch(e){
          console.error("Error fetching Attendance-Logs:", e.response?.data || e.message);
        throw e;
    }
}


export const getAttendance = async () =>{
     try{
        const response = await axios.get(`attendance/all`);
        console.log(response.data);
        return response.data;
    }catch(e){
          console.error("Error fetching Attendance:", e.response?.data || e.message);
        throw e;
    }
}


export const getAttendanceBYid = async (id) =>{
     try{
        const response = await axios.get(`attendance/employee/${id}`);
        console.log(response.data);
        return response.data;
    }catch(e){
          console.error("Error fetching Attendance:", e.response?.data || e.message);
        throw e;
    }
}
// export const GetAttendancePolicy = async() =>{
//     try{
        
//     }
// }


export const GetProjectsByid = async(id) =>{
    try{
        const response = await axios.get(`employee-projects/employee/${id}`);
        console.log(response.data);
        return response.data;
    }catch(e){
          console.error("Error fetching attendance:", e.response?.data || e.message);
        throw e;
    }
}
export const getAllProjects = async() =>{
    try{
        const response = await axios.get(`projects`);
        console.log(response.data);
        return response.data;
    }catch(e){
          console.error("Error fetching attendance:", e.response?.data || e.message);
        throw e;
    }
}