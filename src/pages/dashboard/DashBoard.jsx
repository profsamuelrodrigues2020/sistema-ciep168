import { useEffect, useState } from 'react'
import { FiPlus, FiMessageSquare, FiSearch, FiEdit2, FiFileText } from 'react-icons/fi'
import { Link } from 'react-router-dom'

import Header from '../../components/header/header.jsx'
import Title from '../../components/title/title.jsx'
import Modal from '../../components/modal/modal.jsx'

import api from "../../database/api.js"

import './dashboard.css'

export default function Dashboard(){
  const [alunos, setalunos] = useState([])
  const [detail, setDetail] = useState()
  const [loading, setLoading] = useState(true);
  const [showPostModal, setShowPostModal] = useState(false);

  useEffect(() => {
    async function loadalunos(){
      let lista = []
      setLoading(true);
      await api.get("/alunos")
      //await api.get("/paginas?page=1&limit=5")
      .then(response => {
        lista = response.data
        setalunos([]);
        //setLastDocs(response.data.paginacao.paginaAtual +1);
      })
      await updateState(lista)
      setLoading(false);
    }

    loadalunos();

    return () => { }
  }, [])


  async function updateState(lista){

    if(lista.length > 0){
      let newAlunos = [];

      lista.forEach((aluno) => {
        newAlunos.push({
        matricula:aluno.matricula,
        nome:aluno.nome,
        turma:aluno.turma,
        nascimento:aluno.nascimento,
        sexo:aluno.sexo,
        endereco:aluno.endereco,
        fone:aluno.fone,
        celular:aluno.celular,
        email:aluno.email,
        cpf:aluno.cpf,
        rg:aluno.rg,
        mae:aluno.mae,
        mae_cpf:aluno.mae_cpf,
        mae_fone:aluno.mae_fone,
        pai:aluno.pai,
        pai_cpf:aluno.pai_cpf,
        pai_fone:aluno.pai_fone,
        responsavel:aluno.responsavel,
        responsavel_cpf:aluno.responsavel_cpf,
        responsavel_fone:aluno.responsavel_fone,
        foto:aluno.foto,
        foto_url:aluno.foto_url,
        idade:aluno.idade,
        })
      })
      
      setalunos(alunos => [...alunos, ...newAlunos])

    }
  }



  function toggleModal(item){
    setShowPostModal(!showPostModal)
    setDetail(item)
  }


  if(loading){
    return(
      <div>
        <Header/>

        <div className="content">
          <Title name="Registros de Ocorrências">
            <FiMessageSquare size={25} />
          </Title>

          <div className="container dashboard">
            <span>Buscando alunos...</span>
          </div>
        </div>
      </div>
    )
  }

  return(
    <div>
      <Header/>

      <div className="content">
        <Title name="Registros de Ocorrências">
          <FiFileText size={25} />
        </Title>

        <>
          {alunos.length === 0 ? (
            <div className="container dashboard">
              <span>Nenhum aluno encontrado...</span>
              <Link to="/registration" className="new">
                <FiPlus color="#FFF" size={25} />
                  Nova Ocorrência
              </Link>  
            </div>
          ) : (
            <>
              <Link to="/registration" className="new">
                <FiPlus color="#FFF" size={25} />
                Nova Ocorrência
              </Link>  

              <table>
                <thead>
                  <tr>
                    <th className='right' scope="col">Nome</th>
                    <th scope="col">Matrícula</th>
                    <th scope="col">Turma</th>
                    <th scope="col">Idade</th>
                    <th scope="col">Visualizar / Editar</th>
                  </tr>
                </thead>
                <tbody>
                  {alunos.map((item, index) => {
                    return(
                      <tr key={index}>
                        <td className='right' data-label="Nome">{item.nome}</td>
                        <td data-label="Matrícula">{item.matricula}</td>
                        <td data-label="Turma">{item.turma}</td>
                        <td data-label="Idade">{item.idade}</td>
                        
                        <td data-label="#">
                          <button className="action" style={{ backgroundColor: '#3583f6' }} onClick={ () => toggleModal(item)}>
                            <FiSearch color='#FFF' size={17}/>
                          </button>
                          <Link to={`/new/${item.id}`} className="action" style={{ backgroundColor: '#f6a935' }}>
                            <FiEdit2 color='#FFF' size={17}/>
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>   
            </>
          )}
        </>

      </div>

      {showPostModal && (
        <Modal
          aluno={detail}
          close={ () => setShowPostModal(!showPostModal) }
        />
      )}
    
    </div>
  )
}