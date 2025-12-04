
import './App.css'
import Aluno from './components/Aluno'
import Botao from './components/Botao'
import BotaoIncrementar from './components/BotaoIncrementar'
import Caixa from './components/Caixa'
import CalculadoraMedia from './components/CalculadoraMedia'
import CalculadoraVolumePiscina from './components/CalculadoraVolumePiscina'
import Contador from './components/Contador'
import ImagensReact from './components/ImagensReact'
import ListaExemplo from './components/ListaExemplo'
import MeuComponenteCSS from './components/MeuComponenteCSS'
import MeuComponenteCSSDinamico from './components/MeuComponenteCSSDinamico'
import MeuPrimeiroComponente from './components/MeuPrimeiroComponente'
import Renderizacao from './components/Renderizacao'
import RenderizacaoCondicional from './components/RenderizacaoCondicional'
import { useState } from 'react'

function App() {
  /*const alunos = [
    { nome: "Eduardo", curso: "React", turma: "Turma 01" },
    { nome: "Maria", curso: "Java", turma: "Turma 02" },
    { nome: "Carlos", curso: "JavaScript", turma: "Turma 03" },
    { nome: "José", curso: "React", turma: "Turma 04" },
  ]*/

  const [contador, setContador] = useState(0);
  const incrementarContador=()=>{
    setContador(contador + 1);
  }


  return (
    <>
      {/*<MeuPrimeiroComponente />
      <Botao />
      <Renderizacao />
      <ImagensReact />
      <Contador/>
       <CalculadoraVolumePiscina/> 
       <CalculadoraMedia/> 
       <MeuComponenteCSS/>
       <MeuComponenteCSSDinamico/>
       <ListaExemplo/>
       <RenderizacaoCondicional/>
       {alunos.map((aluno, index) => (
      <Aluno key={index} props={aluno}/>
      ))}
      <Caixa> 
        <h3>Informação importante</h3>
        <p>Este componente mostra como usar porp <code>children</code></p>
      </Caixa>*/}
      <div>
         <h1>Você clicou{contador} vezes no botão</h1>
      <BotaoIncrementar funcao={incrementarContador}/>
      </div>
    
      


    </>
  )
}

export default App
