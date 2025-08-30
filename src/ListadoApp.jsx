import { useState } from "react"
import { AgregarTarea } from "./components/AgregarTarea"

const Items = ({nombre, visto}) =>{
    return(
        <li>{nombre}
            {visto ? '✔' : '❌'}
        </li>)
    
}


export const ListadoApp = () => {
    let listadoSecciones = [
        { id: 0, nombre: 'Instalaciones Necesarias', visto: true},
        { id: 1, nombre: 'Uso de Vite', visto: true},
        { id: 2, nombre: 'Componentes', visto: true},
        { id: 3, nombre: 'Variables JSX', visto: true},
        { id: 4, nombre: 'Props', visto: true},
        { id: 5, nombre: 'Eventos', visto: true},
        { id: 6, nombre: 'UseState', visto: true},
        { id: 7, nombre: 'Redux', visto: false},
        { id: 8, nombre: 'CustomHooks', visto: false}
    ]
    const [Arreglo, SetArreglo] = useState(listadoSecciones)

    const onAgregarTarea = (val) =>{
        let valor = val.trim() 
        if(valor < 1) return
        const envio = {
            id: Arreglo.length + 1,
            nombre : valor,
            visto : false
        }
        SetArreglo([...Arreglo, envio])
    }

  return (
      <>
        <h1>Listado de temas</h1>
        <AgregarTarea agregarTarea={onAgregarTarea}></AgregarTarea>
        <ol>
            {Arreglo.map(item => <Items key={item.id} nombre={item.nombre} visto={item.visto}> </Items>)}
        </ol>
    </>
  )
}
