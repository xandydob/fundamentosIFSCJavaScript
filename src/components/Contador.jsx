import React, { use, useState } from 'react'

function Contador() {
    const [contador, setContador] = useState(0);

  
    function handleclik() {
        setContador(contador+1);
        console.log(contador);
    }

    return (
        <div>
            <p>Você clicou {contador} vezes no botão</p>
            <button onClick={handleclik}>Clique Aqui!</button>
        </div>
    )
}

export default Contador
