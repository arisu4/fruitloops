
import axios from "axios";
import { loginapi } from "../apisList";

const loginService = async (form) => {
  const response = await axios.post(loginapi, form);

  return response.data;
};

export default loginService;
