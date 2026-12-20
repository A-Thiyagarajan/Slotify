import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:4000/api'});api.interceptors.request.use(c=>{const token=localStorage.getItem('slotify-token');if(token)c.headers.Authorization=`Bearer ${token}`;return c});export default api;
