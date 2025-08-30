import { UsuarioContext } from "./UsuarioContext"

const usuario = {
    nombre: 'Sergie Code',
    tecnologia: 'React',
    mail: 'sergieCode@gmail.com',
    redes: '@sergieCode'
}

export const UsuarioProvider = ({children}) => {
  return (
    <>
        <UsuarioContext.Provider value={{ usuario }}>
            {children}
        </UsuarioContext.Provider>
    </>
  )
}
