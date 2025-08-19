import axios from "axios";

const API_URL = "http://localhost:8080/api";

export const registerUser = async (userData) => {
  console.log("Register payload:", userData);
  return await axios.post(`${API_URL}/auth/register`, userData);
};

export const loginUser = async (credentials) => {
  console.log("Login payload:", credentials);
  return await axios.post(`${API_URL}/auth/login`, credentials);
};

export const getProfile = async (token) => {
  console.log("Fetching profile with token:", token);
  return await axios.get(`${API_URL}/auth/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};