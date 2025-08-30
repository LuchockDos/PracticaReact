import { CallBackComponent } from "./components/CallBackComponent"
import { UsuariosComponent } from "./components/UsuariosComponent"

export const HooksApp = () => {
  return (
    <>
        <h1>Aplicación de hooks</h1>
        <hr />
        <UsuariosComponent></UsuariosComponent>
        <hr />
        <CallBackComponent></CallBackComponent>
        <hr />
    </>
  )
}
