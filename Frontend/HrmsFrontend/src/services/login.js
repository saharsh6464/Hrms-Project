import axios from "../configurations/axiousSetup"

export const loginApi  = async (data) => {
  try {
    const response = await axios.post('/login',data);
    console.log(response.data);
    return response.data;
  } catch (e) {
    console.error("Error In login:", e.response?.data || e.message);
    throw e;
  }
};