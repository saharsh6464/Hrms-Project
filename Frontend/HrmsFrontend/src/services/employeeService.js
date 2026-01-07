import axios from "../configurations/axiousSetup"
import instance from "../configurations/axiousSetup";
    //Get all Employees;
    export const  FetchEmployees = async () => {
        try{
            const respone = await axios.get("/employees",{ withCredentials: true});
            return respone.data;
        }
        catch(error){
            console.log(`Error in fetching EMployees : ${error}`);
            throw error;
        }
    }


    //fetch by employee id;
    export const FetchEmployeebyId = async (id) =>{
        try{
            const response = await axios.get(`employees/${id}`);
            console.log(response.data);
            return response.data;
        }catch(e){
            console.log("Error at FetchById"+e);
                throw error;
        }
    }

  export const CreateEmployee = async (employee) => {
  try {
    const response = await axios.post('/employees', employee);
    console.log(response.data);
    return response.data;
  } catch (e) {
    console.error("Error creating employee:", e.response?.data || e.message);
    throw e;
  }
};
    //Hanlde off days
  export const CreateEmployeeOff = async (employee) => {
  try {
    const response = await axios.post('/employee-off-days/bulk', employee);
    console.log(response.data);
    return response.data;
  } catch (e) {
    console.error("Error creating employee:", e.response?.data || e.message);
    throw e;
  }
};



    //Update and employee;
    export const UpdateEmployee = async (id,data) =>{
        try{
            const response = await axios.put(`/employees/${id}`,data,
                {
                    Headers:{
                        'Content-Type':'application/json'
                    }
                }
            );
        }catch(e){
            console.log("Error in updating employee"+e);
            throw error;
        }
    }


    //Update and employee;
    export const UpdateRole = async (id,data) =>{
        try{
            const response = await axios.put(`/employees/updateRole/${id}`,data,
                {
                    Headers:{
                        'Content-Type':'application/json'
                    }
                }
            );
            console.log("updated succesfully");
        }catch(e){
            console.log("Error in updating employee"+e);
            throw error;
        }
    }


        //fetch employee by Id
        export const fetchPersonalDetails = async (id) => {
            try {
                const response = await axios.get(`/employees/${id}`);
                return response.data;
            } catch (e) {
                console.log("Error Occurred fetching By id", e);
                throw e; // correctly rethrow the caught error
            }
        };