
import { FiX } from 'react-icons/fi'
import './modal.css';

export default function Modal({ aluno, close }){
  return(
    <div className="modal">
      <div className="container">
        <button className="close" onClick={ close }>
          <FiX size={25} color="#FFF" />
          Voltar
        </button>

        <main>
          <h1>CIEP 168 - ILDA SILVEIRA RODRIGUES</h1>
          <div className="row">
            <img src={aluno.foto_url} alt="" />
          </div>
          
          <h2>{aluno.nome}</h2>
          <div className="row">
            <span>
              Turma: <i>{aluno.turma}</i>
            </span>
            <span>
              Matrícula: <i>{aluno.matricula}</i>
            </span>
          </div>
          <div className="row">
            <span>
               Data de Nascimento: <i>{aluno.nascimento}</i>
            </span>
            <span>
              Idade: <i>{aluno.idade}</i>
            </span>
          </div>
          <div className="row">
           {aluno.fone !== undefined && (
              <span>Telefone:<i> {` ${aluno.fone}`}</i> </span> 
              )} 
           {aluno.celular !== undefined && (
              <span>Celular:<i> {` ${aluno.celular}`}</i> </span> 
              )} 
          </div>
          <div className="row">
           {aluno.rg !== undefined && (
              <span>RG:<i> {` ${aluno.rg}`}</i> </span> 
              )} 
           {aluno.cpf !== undefined && (
              <span>CPF:<i> {` ${aluno.cpf}`}</i> </span> 
              )} 
          </div>
          <div className="row">
            <span>
               Endereço: <i>{aluno.endereco}</i>
            </span>
          </div>

          <div className="row">
            <span>
              Mãe: <i>{aluno.mae}</i>
            </span><br />
            {aluno.mae_fone !== undefined && (
              <span>Tel:<i> {` ${aluno.mae_fone}`}</i> </span> 
              )} 
          </div>

          <div className="row">
             <span>
              Pai: <i>{aluno.pai}</i>
            </span><br />
            {aluno.pai_fone !== undefined && (
              <span>Telefone:<i> {` ${aluno.pai_fone}`}</i> </span> 
              )} 
          </div>
          <div className="row">
             <span>
              Responsável: <i>{aluno.responsavel}</i>
            </span><br />
             {aluno.responsavel_fone !== undefined && (
              <span>Telefone:<i> {` ${aluno.responsavel_fone}`}</i> </span> 
              )} 
          </div>

        </main>
      </div>
    </div>
  )
}