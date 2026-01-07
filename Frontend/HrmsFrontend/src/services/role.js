import axios from "../configurations/axiousSetup"


export const getRoles  = async () => {
  try {
    const response = await axios.get('/roles');
    console.log(response.data);
    return response.data;
  } catch (e) {
    console.error("Error fetching ROles:", e.response?.data || e.message);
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