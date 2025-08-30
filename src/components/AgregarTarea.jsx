import { useState } from "react"

export const AgregarTarea = ({agregarTarea}) => {
    const [InputValue, SetinputValue] = useState('')
    const onInputChange = (event) =>{
        SetinputValue(event.target.value)
    }
    const onSubmit = (event) =>{
        event.preventDefault()
        agregarTarea(InputValue)
    }
  return (
    <form onSubmit={onSubmit}>
        <input 
            type="text" 
            placeholder="Ingresá nueva tarea"
            value={InputValue}
            onChange={onInputChange}
        />
    </form>
  )
}
