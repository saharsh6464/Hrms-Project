import axios from "../configurations/axiousSetup"

export const AddHoliday  = async (Holiday) => {
  try {
    const response = await axios.post('/holidays', Holiday);
    console.log(response.data);
    return response.data;
  } catch (e) {
    console.error("Error creating Holiday:", e.response?.data || e.message);
    throw e;
  }
};


export const getHoliday = async() =>{
    try{
        const response = await axios.get('/holidays');
        console.log(response.data);
        return response.data;
    }catch(e){
        console.error("Error fetching Holidays:", e.response?.data || e.message);
        throw e;
    }
}