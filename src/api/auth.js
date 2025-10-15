import API from "./axios";

// User Register
export const registerUser = async (data) => {
  const res = await API.post("/auth/register", data);
  return res.data;
};

// User Login
export const loginUser = async (data) => {
  const res = await API.post("/auth/login", data);
  return res.data;
};
