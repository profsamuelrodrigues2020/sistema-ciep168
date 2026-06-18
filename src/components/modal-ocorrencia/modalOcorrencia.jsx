
import { FiX } from 'react-icons/fi'
import '../modal/modal.css';
import { useLayoutEffect } from 'react';

export default function ModalOcorrencia({ ocorrencia, close }){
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
            <span>Data: <i>{ocorrencia.data}</i></span>
          </div>
          <div className="row">
            <span>Professor: <i>{ocorrencia.professor}</i></span>
            <span>Disciplina: <i>{ocorrencia.disciplina}</i></span>
          </div>
          <div className="row">
            <span>Aluno: <i>{ocorrencia.aluno}</i></span>
            <span>Turma: <i>{ocorrencia.turma}</i></span>
          </div>
          <div className="row">
            <span>Convocar Responsável?: <i>{ocorrencia.status}</i></span>
            <span>Situação: <i>{ocorrencia.progresso}</i></span>
          </div>
          {ocorrencia.complemento &&
            <div className="row">
                <span>Complemento:</span>
                <span><i>{ocorrencia.complemento}</i></span>
            </div>
          }
            {ocorrencia.frequencia && 
                <>
                    <p>Problemas de frequência</p>
                    <ul>
                        {ocorrencia.frequencia.map(item=>{
                            return <li key={item}>
                                {item}
                            </li>
                        })}
                    </ul>
                </>
            }

             {ocorrencia.comportamento && 
                <>
                    <p>Problemas de Comportamento</p>
                    <ul>
                        {ocorrencia.comportamento.map(item=>{
                            return <li key={item}>
                                {item}
                            </li>
                        })}
                    </ul>
                </>
            }

             {ocorrencia.rendimento && 
                <>
                    <p>Problemas de Rendimento</p>
                    <ul>
                        {ocorrencia.rendimento.map(item=>{
                            return <li key={item}>
                                {item}
                            </li>
                        })}
                    </ul>
                </>
            }
        </main>
      </div>
    </div>
  )
}