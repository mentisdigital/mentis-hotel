import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || (
    window.location.protocol === 'https:' 
      ? window.location.origin.replace(':3000', ':5000') + '/api'
      : 'http://0.0.0.0:5000/api'
  )
});
API.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export default API;