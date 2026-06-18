import api from "./api.js";
// /users/img/:id
async function Listar(name, turma){
    
    let url="/alunos";

    try {

        if (name && turma) {
            url=`/alunos?name=${name}&turma=${turma}`;
        }else{
            if (name) {
                url=`/alunos?name=${name}`;
            }else{
                if (turma) {
                    url=`/alunos?turma=${turma}`
                }
            }
        }

        const resp = await  api.get(url);
      
        return resp.data
    } catch (error) {
        console.log(error)
    }
}

async function findById(id){
    
    let url=`/users/${id}`;
    try {
       const resp = await  api.get(url);
        return resp.data
    } catch (error) {
        console.log(error)
    }
}

async function inserir(formData, id){
    
    let url=`/users/img/${id}`;

    try {
        const resp = await api.put(url, formData, {
               
            headers:{
                'Content-Type': 'multipart/form-data'
            }
        });

       
    } catch (error) {
        console.log(error)
    }
}

async function excluir(matricula){

    let url=`/alunos/${matricula}`;

    try {
        const resp = await api.delete(url);
    } catch (error) {
        console.log(error)
    }
}

export default {Listar, inserir, excluir, findById};
      
    