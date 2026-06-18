import { useEffect, useState } from 'react'
import { FiPlus, FiMessageSquare, FiSearch, FiEdit2, FiFileText } from 'react-icons/fi'
import { Link } from 'react-router-dom'

import Header from '../../components/header/header.jsx'
import Title from '../../components/title/title.jsx'
import Modal from '../../components/modal-ocorrencia/modalOcorrencia.jsx';

import api from "../../database/api.js";
import dbOcorrencias from "../../database/ocorrencias.js";
import './dashboard.css'

export default function Dashboard(){
  const [ocorrencias, setOcorrencias] = useState([])
  const [detail, setDetail] = useState()
  const [loading, setLoading] = useState(true);
  const [showPostModal, setShowPostModal] = useState(false);

  useEffect(() => {
    async function loadOcorrencias(){
      let lista = []
      setLoading(true);
      await dbOcorrencias.find()
      .then(response => {
        lista = response.data
        setOcorrencias([]);
      })
      updateState(lista)
      setLoading(false);
    }

    loadOcorrencias();

    return () => { }
  }, [])


  async function updateState(lista){

    if(lista.length > 0){
      let newOcorrecias = [];

      lista.forEach((ocorrencia) => {
        newOcorrecias.push({
        professor:ocorrencia.professor,
        disciplina:ocorrencia.disciplina,
        aluno:ocorrencia.aluno,
        turma:ocorrencia.turma,
        status:ocorrencia.status,
        data:ocorrencia.data,
        data:ocorrencia.comportamento,
        complemento:ocorrencia.complemento,
        progresso:ocorrencia.progresso,
        frequencia:ocorrencia.frequencia,
        comportamento:ocorrencia.comportamento,
        comportamento:ocorrencia.comportamento,
        rendimento:ocorrencia.rendimento,
        })
      })
      
      setOcorrencias(ocorrencias => [...ocorrencias, ...newOcorrecias])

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
            <span>Buscando ocorrências...</span>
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
          {ocorrencias.length === 0 ? (
            <div className="container dashboard">
              <span>Nenhuma ocorrência encontrada...</span>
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
                    <th scope="col">Data</th>
                    <th scope="col">Professor</th>
                    <th scope="col">Disciplina</th>
                    <th scope="col">Aluno</th>
                    <th scope="col">Turma</th>
                    <th scope="col">Status</th>
                    <th scope="col">Progresso</th>
                    <th scope="col">Visualizar / Editar</th>
                  </tr>
                </thead>
                <tbody>
                  {ocorrencias.map((item, index) => {
                    return(
                      <tr key={index}>
                        <td data-label="Data">{item.data}</td>
                        <td data-label="Professor">{item.professor}</td>
                        <td data-label="Disciplina">{item.disciplina}</td>
                        <td data-label="Aluno">{item.aluno}</td>
                        <td data-label="Turma">{item.turma}</td>
                        <td data-label="Status">{item.status}</td>
                        <td data-label="Progresso">{item.progresso}</td>
                        
                        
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
          ocorrencia={detail}
          close={ () => setShowPostModal(!showPostModal) }
        />
      )}
    
    </div>
  )
}