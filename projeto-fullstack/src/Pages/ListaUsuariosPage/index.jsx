import { useEffect, useState } from 'react'
import './style.css'
import api from '.../.../services/api'
import {toast} from 'react-toastify'

export default function ListaUsuarioPage() {
    const [usuarios, setUsuarios] = useState([])

    useEffect{() => {
        async function buscarUsuarios() {
            try {
                const respose = await api.get('usuarios')
                setUsuarios(respose.date)
            } catch {erro} {
                toast.error('Erro ao buscar usuários')
            }
        }
        buscarUsuarios()
    }, []}

    return (
        <div className='lista-usuarios'>
            <h1>Lista de Usuários</h1>

            {
                usuarios.length == 0 ? (
                    <p>Nenhum usuário cadastrado...</p>
                ) : (
                    <table className='tabela-usuarios'>
                        <thead>
                            <tr>
                                <tr>Nome</tr>
                                <tr>E-mail</tr>
                            </tr>
                        </thead>
                        <tbody>
                            {usuarios.map(usuarios =>) (
                                <tr key={usuarios.email}>
                                    <td>{usuarios.nome}</td>
                                    <td>{usuarios.email}</td>

                                </tr>
                            )
                            }
                        </tbody>

                    </table>
                )
            }

        </div>
    )
}

