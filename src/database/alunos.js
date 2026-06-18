import api from "./api.js";

async function create(aluno){
    let url="/alunos";
    try {
        return await api.post(url, aluno);
    } catch (error) {
        console.log(error);
    }
}

async function find(){
    let url="/alunos";
    try {
        return await api.get(url);
    } catch (error) {
        console.log(error);
    }
}


export default {create, find};