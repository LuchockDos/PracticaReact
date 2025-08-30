import { UsuarioContext } from "../context/UsuarioContext";
import { useContext } from "react";

export const LoginScreen = () => {

      const { usuario } = useContext(UsuarioContext);
  return (
    <>
        {usuario.nombre}
        {usuario.email}
        {usuario.tecnologia}
        {usuario.redes}

    </>
  )
}
