import api from "./api.js";

async function create(professor){
    let url="/professores";
    try {
        return await api.post(url, professor);
    } catch (error) {
        console.log(error);
    }
}

async function find(){
    let url="/professores";
    try {
        return await api.get(url);
    } catch (error) {
        console.log(error);
    }
}


export default {create, find};