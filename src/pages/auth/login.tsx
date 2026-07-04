import { useState } from "react"
import api from "../../api/client";
import { useNavigate } from "react-router-dom";

export default function login() {
    const [username, setUsername] = useState('');
    const [passwd, setPasswd] = useState('');
    const navigate = useNavigate();

    async function handleSubmit() {
        console.log({ username, passwd });
        let r = await api.post('/auth/login', {
            username: username,
            password: passwd,
        });
        console.log(r);
        if (r.success) {
            localStorage.setItem("token", r.data);
            alert('logged in');
            navigate('/me');
        } else {
            alert(r.error);
        }
    }

    return <div>
        <h2>Login</h2>
        <input
            type="text"
            name="username"
            placeholder="Mahmut Tuncer"
            id="name"
            value={username}
            onChange={e => setUsername(e.target.value)}
        />
        <input
            type="password"
            name="password"
            placeholder="ruhi123"
            id="password"
            value={passwd}
            onChange={e => setPasswd(e.target.value)}
        />
        <button onClick={handleSubmit}>Submut</button>
        <button onClick={() => navigate('/')}>Home</button>
    </div>
}
