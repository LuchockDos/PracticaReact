import { useContext } from "react";
import { UsuarioContext } from "../context/UsuarioContext";

export const HomeScreen = () => {
  const { usuario } = useContext(UsuarioContext);

  return (
    <>
      <h2>Datos del usuario</h2>
      <table border="1">
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Tecnología</th>
            <th scope="col">Email</th>
            <th scope="col">Redes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{usuario.nombre}</td>
            <td>{usuario.tecnologia}</td>
            <td>{usuario.mail}</td>
            <td>{usuario.redes}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};
