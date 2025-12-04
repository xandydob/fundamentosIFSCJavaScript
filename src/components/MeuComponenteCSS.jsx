import React from 'react'
import style from'./MeuComponenteCSS.module.css'

function MeuComponenteCSS() {
  return (
    <div>
      <h2 className = {style.title}>Título do meu componente</h2>
      <h2 style={{color:"purple", fontSize:"30px"}}>Teste de CSS INline</h2>
    </div>
  )
}

export default MeuComponenteCSS
