import { createContext } from "react";

export const UsuarioContext = createContext();

//UsuarioContext en el video de sergieCode. Miralo esa parte de nuevo si no lo entendes,
/**
 * el UsuarioProvider es el que le da el usuario al contexto(UsuarioContexto), 
 * que es el que le da el usuario a los demas
 * El UserProvider es el componente que envuelve a los hijos y le da un valor (ej: user) al Contexto.

El Contexto funciona como un "canal" o "caja común" donde vive ese valor.

Los componentes hijos usan useContext para leer ese valor sin necesidad de que el padre se los pase con props.

👉 O sea:
UserProvider → Contexto → Hijos (useContext)

El UserProvider se encarga de "inyectar" el usuario dentro del Contexto.
Ese Contexto actúa como un canal global, al que cualquier componente hijo puede acceder
usando useContext, sin necesidad de recibir props manualmente.

MIRA DE NUEVO EL VIDEO PORQUE UNA PARTE NO ESTA ACA
 *  */ 
