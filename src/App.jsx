import { Routes, Route, Navigate } from 'react-router-dom'
import { NavBar } from './components/navBar'
import { AboutScreen } from './Routes/AboutScreen'
import { ContactScreen } from './Routes/ContactScreen'
import { HomeScreen } from './Routes/HomeScreen'
import { UsuarioProvider } from './context/UsuarioProvider'
import { LoginScreen } from './Routes/LoginScreen'

export const App = () => {
  return (
    <UsuarioProvider>
        <NavBar></NavBar>

        <Routes>
            <Route path='/' element= { <HomeScreen></HomeScreen> }></Route>
            <Route path='/login' element= { <LoginScreen></LoginScreen> }></Route>
            <Route path='/about' element= { <AboutScreen></AboutScreen> }></Route>
            <Route path='/contact' element= { <ContactScreen></ContactScreen> }></Route>  
            <Route path='/*' element= { <Navigate to='/'/>}></Route>   
        </Routes>
    </UsuarioProvider>
  )
}
