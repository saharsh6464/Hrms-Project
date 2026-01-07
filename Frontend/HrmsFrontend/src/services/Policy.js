import axios from "../configurations/axiousSetup";


export const getPolicy  = async () => {
  try {
    const response = await axios.get('/attendance-policies');
    console.log(response.data);
    return response.data;
  } catch (e) {
    console.error("Error fetching ROles:", e.response?.data || e.message);
    throw e;
  }
};


export const CreatePolicy = async (Policy) => {
    try{
        const response = await axios.post('/attendance-policies',Policy);
        console.log(response.data);
        return response.data;
    }
    catch(e){
        console.error("Error fetching ROles:", e.response?.data || e.message);
        throw e;
    }
}