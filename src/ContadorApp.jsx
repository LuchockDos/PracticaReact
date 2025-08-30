import React from 'react'
import { useState } from 'react'

export const ContadorApp = ({value}) => {
    const [Contador, setContador] = useState(value)

    const  decrementar = () => {
        if(Contador > 0){
            setContador(Contador - 1)
        }else return
    }
    const incrementar = () => setContador(Contador + 1)
    const reset = () => setContador(0)

  return (
    <>
    <h1>Contador: {Contador}</h1>
    <button onClick={incrementar}> +1 </button>
    <button onClick={decrementar}> -1 </button>
    <button onClick={reset}>Resetear</button>
    </>
  )
}
