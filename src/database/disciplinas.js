import api from "./api.js";

async function create(disciplina){
    let url="/disciplinas";
    try {
        return await api.post(url, disciplina);
    } catch (error) {
        console.log(error);
    }
}

async function find(){
    let url="/disciplinas";
    try {
        return await api.get(url);
    } catch (error) {
        console.log(error);
    }
}


export default {create, find};