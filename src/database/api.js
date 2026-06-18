import axios from "axios";

const api = axios.create({
   //baseURL:"https://devhouse-9bga.onrender.com"
    baseURL:"http://192.168.247.8:3333"
})

export default api;