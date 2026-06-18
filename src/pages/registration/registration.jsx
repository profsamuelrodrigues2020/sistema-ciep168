
import { useState, useEffect, useContext  } from 'react'
import {FiFileText} from 'react-icons/fi'
import { toast } from 'react-toastify'
import { useParams, useNavigate } from 'react-router-dom'

import Header from '../../components/header/header.jsx'
import Title from '../../components/title/title.jsx'

import {AuthContext} from '../../contexts/auth.jsx'


import dbOcorrencia from "../../database/ocorrencias.js";
import dbAlunos from "../../database/alunos.js";
import dbProfessores from "../../database/professores.js";
import dbDisciplinas from "../../database/disciplinas.js";

import dataFormat from '../../utils/dataFormat.js'

import './registration.css';

export default function Registration(){
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [alunos, setAlunos] = useState([]);
  const [professores, setProfessores] = useState([]);
  const [disciplinas, setDisciplinas] = useState([]);
  const [alunoSelecionado, setAlunoSelecionado] = useState(0);
  const [professorSelecionado, setProfesorSelecionado] = useState(0);
  const [disciplinaSelecionada, setDisciplinaSelecionada] = useState(0);
  const [turma, setTurma] = useState('');
  const [comportamento, setComportamento] = useState('');
  const [rendimento, setRendimento] = useState('');
  const [frequencia, setFrequencia] = useState('');
  const [loading, setLoading] = useState(true);
  const [progresso, setProgresso] = useState('Aberto')
  const [status, setStatus] = useState('Não')
  const [complemento, setComplemento] = useState('')
  const [listaFrequencia, setListaFrequencia] = useState([])
  const [listaComportamento, setlistaComportamento] = useState([])
  const [listaRendimento, setListaRendimento] = useState([])

  
  
    useEffect(() => {
    async function loadData(){
      setLoading(true);
      let listaAlunos = []
      await dbAlunos.find()
      .then(response => {
        listaAlunos = response.data
        if(listaAlunos.length === 0){
          console.log("NENHUMA ALUNO ENCONTRADO");
          setAlunos([ { id: '1', nome: 'FREELA' } ])
          setLoading(false);
          return;
        }
        setAlunos([]);
      })
      setAlunos(alunos => [...alunos, ...listaAlunos])
      setAlunoSelecionado(listaAlunos[0].nome);
      setTurma(listaAlunos[0].turma);
      

      let listaProfessores = []
      await dbProfessores.find()
      .then(response => {
        listaProfessores = response.data
        if(listaProfessores.length === 0){
          console.log("NENHUMA ALUNO ENCONTRADO");
          setCustomers([ { id: '1', nomeFantasia: 'FREELA' } ])
          setLoading(false);
          return;
        }
        setProfessores([]);
      })
      setProfessores(professores => [...professores, ...listaProfessores])
      setProfesorSelecionado(listaProfessores[0].name);

      let listaDisciplinas = []
      await dbDisciplinas.find()
      .then(response => {
        listaDisciplinas = response.data
        if(listaDisciplinas.length === 0){
          console.log("NENHUMA DISCIPLINA ENCONTRADA");
          setDisciplinas([ { id: '1', name: 'FREELA' } ])
          setLoading(false);
          return;
        }
        setDisciplinas([]);
      })
      setDisciplinas(disciplinas => [...disciplinas, ...listaDisciplinas])
      setDisciplinaSelecionada(listaDisciplinas[0].name);
      
      setLoading(false);
    }

    loadData();

    return () => { }
  }, [])

  function handleChangeAluno(e){
    setAlunoSelecionado(alunos[e.target.value].nome)
    setTurma(alunos[e.target.value].turma);
  }
  async function handleRegister(e){
    e.preventDefault();
     console.log(alunoSelecionado)
     console.log(turma)
    if (frequencia === "" && comportamento === "" && rendimento === "" && complemento === "") {
      toast.error("Prencha as informações obrigatórias");
      return
    }
    const ocorrencia = {
      professor: professorSelecionado,
      disciplina: disciplinaSelecionada,
      aluno: alunoSelecionado,
      turma: turma,
      status: status,
      complemento: complemento,
      data:dataFormat(new Date()),
      progresso,
    }
    if (listaFrequencia.length > 0) {
      ocorrencia.frequencia = listaFrequencia
    }
    if (listaComportamento.length > 0) {
      ocorrencia.comportamento = listaComportamento
    }
    if (listaRendimento.length > 0) {
      ocorrencia.rendimento = listaRendimento
    }
    if (complemento !== "") {
      ocorrencia.complemento = complemento
    }
    //registrar ocorrência
    let response = await dbOcorrencia.create(ocorrencia);
    console.log(response.data.ocorrencia)
    toast.success(response.data.message);
    navigate("/dashboard")
  }



  function handleComportamento(e){
    if (e.target.value === "Selecione") {
      setComportamento(e.target.value)
      return
    }
    setComportamento(e.target.value)
    setlistaComportamento([...listaComportamento, e.target.value])
  }
  function handleFrequencia(e){
    if (e.target.value === "Selecione") {
      setFrequencia(e.target.value)
      return
    }
    setFrequencia(e.target.value)
    setListaFrequencia([...listaFrequencia, e.target.value])
  }
  function handleRendimento(e){
    if (e.target.value === "Selecione") {
      setRendimento(e.target.value)
      return
    }
    setRendimento(e.target.value)
    setListaRendimento([...listaRendimento, e.target.value])
  }

  return(
    <div>
      <Header/>

      <div className="content">
        <Title name={id ? "Editando Chamado" : "Ficha de Acompanhamento"}>
          <FiFileText size={25}/>
        </Title>

        <div className="container">
          <form className="form-registration" onSubmit={handleRegister}>
            <div className='content-row'>

              <div>
                <label>Data</label><br />
                <input type="text" disabled value={dataFormat(new Date())}/>
              </div>

              <div>
                <label>Professor</label><br />
                {
                  loading ? (
                    <input type="text" disabled={true} value="Carregando..." />
                  ) : (
                    <select value={professorSelecionado} onChange={(e)=>setProfesorSelecionado(e.target.value)}>
                      {professores.map((item, index) => {
                        return(
                          <option key={index} value={item.name}>
                            {item.name}
                          </option>
                        )
                      })}
                    </select>
                  )
                }
              </div>
              
              <div>
                
                <label>Disciplina</label><br />         
                {
                  loading ? (
                    <input type="text" disabled={true} value="Carregando..." />
                  ) : (
                    <select value={disciplinaSelecionada} onChange={(e)=>setDisciplinaSelecionada(e.target.value)}>
                      {disciplinas.map((item, index) => {
                        return(
                          <option key={index} value={index}>
                            {item.name}
                          </option>
                        )
                      })}
                    </select>
                  )
                }
              </div>

             

            </div>

            <div className="content-row">
                 <div>
                <label>Aluno</label><br />
                {
                  loading ? (
                    <input type="text" disabled={true} value="Carregando..." />
                  ) : (
                    <select value={alunoSelecionado} onChange={handleChangeAluno}>
                      {alunos.map((item, index) => {
                        return(
                          <option key={index} value={index}>
                            {item.nome}
                          </option>
                        )
                      })}
                    </select>
                  )
                }
              </div>
                
              <div>
                <label>Turma</label><br />
                <input type="text" value={turma} readOnly/>
              </div>
            </div>
              <div className="collum">
                <div className="content-row">
                  <div>
                    <label>Comportamento</label><br />
                    <select value={comportamento}   onChange={handleComportamento}>
                      <option value="Selecione">Selecione</option>
                      <option value="O aluno(a) fala alto durante a aula.">O aluno(a) fala alto durante a aula.</option>
                      <option value="O aluno(a) mantém conversas paralelas com outros alunos durante a aula.">O aluno(a) mantém conversas paralelas com outros alunos durante a aula.</option>
                      <option value="O aluno(a) usa o celular ou outro aparelho eletrônico durante a aula sem o consentimento do professor.">O aluno(a) usa o celular ou outro aparelho eletrônico durante a aula sem o consentimento do professor.</option>
                      <option value="O aluno(a) pediu ao professor para beber água e não retornou ou demorou para retornar.">O aluno(a) pediu ao professor para beber água e não retornou ou demorou para retornar.</option>
                      <option value="O aluno(a) pediu ao professor para ir ao banheiro e não retornou.">O aluno(a) pediu ao professor para ir ao banheiro e não retornou.</option>
                      <option value="O aluno(a) foi desrespeitoso com o professor.">O aluno(a) foi desrespeitoso com o professor.</option>
                      <option value="O aluno(a) foi desrespeitoso com o/os colegas.">O aluno(a) foi desrespeitoso com o/os colegas.</option>
                      <option value="O aluno(a) danificou o espaço físico/equipamento(s)/mobiliário(s) da escola.">O aluno(a) danificou o espaço físico/equipamento(s)/mobiliário(s) da escola.</option>
                    </select>
                  </div>
                </div>
                <ul>
                  {listaComportamento.map((item, index) =>{
                    return(
                      <li key={index}>
                        {item}
                      </li>
                    )
                  })}
                </ul>
              </div>

              
              <div className="collum">
                <div className="content-row">
                  <div>
                    <label>Frequência </label><br />
                      <select value={frequencia}   onChange={handleFrequencia}>
                      <option value="Selecione">Selecione</option>
                      <option value="O aluno(a) tem baixa frequência.">O aluno(a) tem baixa frequência.</option>
                      <option value="O aluno(a) chega atrasado com frequência a aula.">O aluno(a) chega atrasado com frequência a aula.</option>
                      <option value="O aluno(a) se retirou da aula antes do término sem o consentimento do professor.">O aluno(a) se retirou da aula antes do término sem o consentimento do professor.</option>
                    </select>
                  </div>
                </div>
                <ul>
                  {listaFrequencia.map((item, index) =>{
                    return(
                      <li key={index}>
                        {item}
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="collum">
                <div className="content-row">
                  <div>
                    <label>Rendimento</label><br />
                    <select value={rendimento}  onChange={handleRendimento}>
                      <option value="Selecione">Selecione</option>
                      <option value="O aluno(a) não leva o material didático para a aula.">O aluno(a) não leva o material didático para a aula.</option>
                      <option value="O aluno(a) não copia a matéria.">O aluno(a) não copia a matéria.</option>
                      <option value="O aluno(a) fez parcialmente a(as) atividade(s) propostas pelo professor.">O aluno(a) fez parcialmente a(as) atividade(s) propostas pelo professor.</option>
                      <option value="O aluno(a) não faz as atividades propostas pelo professor.">O aluno(a) não faz as atividades propostas pelo professor.</option>
                      <option value="O aluno(a) não realizou as avaliações.">O aluno(a) não realizou as avaliações.</option>
                      <option value="O aluno(a) faltou a avaliação de recuperação de notas.">O aluno(a) faltou a avaliação de recuperação de notas.</option>
                    </select>
                  </div>
                </div>
                <ul>
                  {listaRendimento.map((item, index) =>{
                      return(
                        <li key={index}>
                          {item}
                        </li>
                      )
                  })}
                </ul>
              </div>  
             
              <div className='content-colom'>
                <label>Complementações</label>
                  <textarea
                  type="text"
                  placeholder="Descreva os fatos ocorridos...(opcional)."
                  value={complemento}
                  onChange={ (e) => setComplemento(e.target.value) }
                />
              </div>
              
              <div className='content-row'>
                <div>
                  <label>Convocar Responsável?</label><br />
                <div className="status">
                <input
                  type="radio"
                  name="radioResponsavel"
                  value="Sim"
                  onChange={ (e) => setStatus(e.target.value)}
                  checked={ status === 'Sim' }
                />
                <span>Sim</span>

                <input
                  type="radio"
                  name="radioResponsavel"
                  value="Não"
                  onChange={(e) => setStatus(e.target.value)}
                  checked={ status === 'Não' }
                />
                <span>Não</span>
              </div>
              </div>
                <div>
                  <label>Status</label>
                  <div >
                    <input
                      type="radio"
                      name="radio"
                      value="Aberto"
                      onChange={(e) => setProgresso(e.target.value)}
                      checked={ progresso === 'Aberto' }
                    />
                    <span>Aberto</span>

                    <input
                      type="radio"
                      name="radio"
                      value="Progresso"
                      onChange={(e) => setProgresso(e.target.value)}
                      checked={ progresso === 'Progresso' }
                    />
                    <span>Progresso</span>

                    <input
                      type="radio"
                      name="radio"
                      value="Concluído"
                      onChange={(e) => setProgresso(e.target.value)}
                      checked={ progresso === 'Concluído' }
                    />
                    <span>Concluído</span>
                  </div>
                </div>
              </div>
            <button type="submit">Registrar</button>
          </form>
        </div>
      </div>
    </div>
  )
}