import { useCallback, useState } from "react"
import { Incrementar } from "./Incrementar"

export const CallBackComponent = () => {

    const [counter, setCounter] = useState(0)

    const incrementarPadre = useCallback(
        (val)=>{
        setCounter(contador => contador + val)
    },[])
    
  return (
   <>
        <h1>Contador con useCallback</h1>
        <h3>Contador: {counter}</h3>
        <Incrementar incrementar={incrementarPadre} ></Incrementar>
   </>
  )
}
