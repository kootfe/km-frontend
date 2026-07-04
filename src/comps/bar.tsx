import { useNavigate } from "react-router-dom"

export default function bar() {
    const navigate = useNavigate();
    return <header>
        <h1>Kitten's Mayhem</h1>
        <div className="nav-items">
            <button onClick={() => navigate('/sheet/list')}>Sheet</button>
            <button onClick={() => navigate('/sheet/create')}>Crt</button>
            <button onClick={() => navigate('/auth/login')}>Login</button>
            <button onClick={() => navigate('/auth/register')}>Register</button>
            <button onClick={() => navigate('/me')}>Me</button>
            <button onClick={() => navigate('/')}>Home</button>
        </div>
    </header>
}
