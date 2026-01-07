import axios from "../configurations/axiousSetup"

export const getDepartments = async() =>{
    try{
        const response = await axios.get(`departments`);
        console.log(response.data);
        return response.data;
    }catch(e){
          console.error("Error fetching Departments:", e.response?.data || e.message);
        throw e;
    }
}


  export const CreateDepartment = async (Department) => {
  try {
    const response = await axios.post('/departments', Department);
    console.log(response.data);
    return response.data;
  } catch (e) {
    console.error("Error creating Department:", e.response?.data || e.message);
    throw e;
  }
};