import axios from "axios";

const axiosInstanceWC = axios.create({
  baseURL: import.meta.env.VITE_BASEURL,
  withCredentials: true,
});
const axiosInstanceIN = axios.create({
  baseURL: import.meta.env.VITE_BASEURL,
  withCredentials: "include",
});
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASEURL,
});

export { axiosInstance, axiosInstanceWC, axiosInstanceIN };
