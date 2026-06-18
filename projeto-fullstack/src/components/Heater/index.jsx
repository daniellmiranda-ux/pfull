import { Link } from "react-router-dom";
import './style.css'

export default function Header(){
    return(
        <header className='header'>
            <p>Sistema de Gerenciamento de Usuarios</p>

            <nav>
                <Link to='/'>Inicio</Link>
                <Link to='/cadastro'>Cadastrar</Link>
                <Link to='/listar-usuario'>Listar de Usuarios</Link>
            </nav>
        </header>
    )
}

