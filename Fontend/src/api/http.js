import axios from 'axios';

const http = axios.create({
  baseURL: 'http://localhost:5000',
  withCredentials: false
});

export default http;
