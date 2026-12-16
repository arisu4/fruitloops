
import axios from "axios";
import { registerapi } from "../apisList";

const registerService = async (Userdata) => {
  try {
    const response = await axios.post(registerapi, Userdata);

    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Registration failed. Please try again.",
    };
  }
};

export default registerService;
