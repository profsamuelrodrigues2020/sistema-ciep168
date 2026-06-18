
import { useState, useEffect, useContext  } from 'react'
import Header from '../../components/header/header.jsx'
import Title from '../../components/title/title.jsx'
import {FiFileText} from 'react-icons/fi'

import {AuthContext} from '../../contexts/auth.jsx'
import { db } from '../../services/firebaseConnect.js'
import {collection, getDocs, getDoc, doc, addDoc, updateDoc} from 'firebase/firestore'

import { useParams, useNavigate } from 'react-router-dom'

import { toast } from 'react-toastify'

import api from '../../database/api.js'
import dataFormat from '../../utils/dataFormat.js'

import './registration.css';

const listRef = collection(db, "customers");

export default function Registration(){
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([])
  const [loadCustomer, setLoadCustomer] = useState(true);
 
  const [assunto, setAssunto] = useState('Suporte')
  const [idCustomer, setIdCustomer] = useState(false)
  const [customerSelected, setCustomerSelected] = useState(0)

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
    async function loadalunos(){
      setLoading(true);
      let listaAlunos = []
      await api.get("/alunos")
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
      await api.get("/professores")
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
      await api.get("/disciplinas")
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

    loadalunos();

    return () => { }
  }, [])

 


  function handleOptionChange(e){
    setStatus(e.target.value);
  }

  function handleChangeSelect(e){
    setAssunto(e.target.value)
  }

  function hnadleChangeCustomer(e){
    setCustomerSelected(e.target.value)
    console.log(customers[e.target.value].nomeFantasia);
  }

  function hnadleChangeAluno(e){
    setAlunoSelecionado(e.target.value)
    setTurma(alunos[e.target.value].turma)
   
  }

  function hnadleChangeDisciplina(e){
    setDisciplinaSelecionada(e.target.value)
  }

  async function handleRegister(e){
    e.preventDefault();

    if (frequencia !== "" || comportamento !== "" || rendimento !== "") {
      
      const registro = {
        professor: professorSelecionado,
        disciplina: disciplinaSelecionada,
        aluno: alunoSelecionado,
        turma: turma,
        status: status,
        data:dataFormat(new Date()),
        progresso,
      }

      if (listaFrequencia.length > 0) {
        registro.frequencia = listaFrequencia
      }

      if (listaComportamento.length > 0) {
        registro.comportamento = listaComportamento
      }

      if (listaRendimento.length > 0) {
        registro.rendimento = listaRendimento
      }

      if (complemento !== "") {
        registro.complemento = complemento
      }

      console.log(registro)

      return
    }else{
      console.log("Nada")
      return
    }

    if(idCustomer){
      //Atualizando chamado
      const docRef = doc(db, "chamados", id)
      await updateDoc(docRef, {
        cliente: customers[customerSelected].nomeFantasia,
        clienteId: customers[customerSelected].id,
        assunto: assunto,
        complemento: complemento,
        status: status,
        userId: user.uid,
      })
      .then(() => {
        toast.info("Chamado atualizado com sucesso!")
        setCustomerSelected(0);
        setComplemento('');
        navigate('/dashboard')
      })
      .catch((error) => {
        toast.error("Ops erro ao atualizar esse chamado!")
        console.log(error);
      })

      return;
    }


    //Registrar um chamado
    await addDoc(collection(db, "chamados"), {
      created: new Date(),
      cliente: customers[customerSelected].nomeFantasia,
      clienteId: customers[customerSelected].id,
      assunto: assunto,
      complemento: complemento,
      status: status,
      userId: user.uid,
    })
    .then(() => {
      toast.success("Chamado registrado!")
      setComplemento('')
      setCustomerSelected(0)
    })
    .catch((error) => {
      toast.error("Ops erro ao registrar, tente mais tarde!")
      console.log(error);
    })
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
                          <option key={index} value={index}>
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
                    <select value={disciplinaSelecionada} onChange={(e)=>setDisciplinaSelecionada(e.textarea.value)}>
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
                    <select value={alunoSelecionado} onChange={(e)=>setAlunoSelecionado(e.target.value)}>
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
                  onChange={handleOptionChange}
                  checked={ status === 'Sim' }
                />
                <span>Sim</span>

                <input
                  type="radio"
                  name="radioResponsavel"
                  value="Não"
                  onChange={handleOptionChange}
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
                      onChange={handleOptionChange}
                      checked={ progresso === 'Aberto' }
                    />
                    <span>Aberto</span>

                    <input
                      type="radio"
                      name="radio"
                      value="Progresso"
                      onChange={handleOptionChange}
                      checked={ progresso === 'Progresso' }
                    />
                    <span>Progresso</span>

                    <input
                      type="radio"
                      name="radio"
                      value="Atendido"
                      onChange={handleOptionChange}
                      checked={ progresso === 'Atendido' }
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