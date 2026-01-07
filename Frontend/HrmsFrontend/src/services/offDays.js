import axios from "../configurations/axiousSetup";



export const getEmployeeOff  = async (id) => {
  try {
    const response = await axios.get('/employee-off-days');
    console.log(response.data);
    return response.data;
  } catch (e) {
    console.error("Error fetching Employee Off Data:", e.response?.data || e.message);
    throw e;
  }
};


export const CreateRole = async (Role) => {
    try{
        const response = await axios.post('/roles',Role);
        console.log(response.data);
        return response.data;
    }
    catch(e){
        console.error("Error fetching ROles:", e.response?.data || e.message);
        throw e;
    }
}