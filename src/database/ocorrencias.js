import api from "./api.js";

async function create(ocorrencia){
    let url="/ocorrencias";
    try {
        return await api.post(url, ocorrencia);
    } catch (error) {
        console.log(error);
    }
}

async function find(){
    let url="/ocorrencias";
    try {
        return await api.get(url);
    } catch (error) {
        console.log(error);
    }
}


export default {create, find};