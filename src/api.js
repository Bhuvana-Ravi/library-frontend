import axios from "axios";

const BASE_URL = "https://librarymanagement-2-n0df.onrender.com";

// LOGIN - get token
export const login = (data) => {
  return axios.post(`${BASE_URL}/books/token`, data);
};

// GET BOOKS - protected API
export const getBooks = (token) => {
  return axios.get(`${BASE_URL}/books`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};