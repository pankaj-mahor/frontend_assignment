import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.datakeep.civicdays.in/api/search/dataset',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15000,
});

export default api;
