import { useEffect, useState } from 'react';
import api, { ensureLoggedIn } from '../../api/client';
import { useNavigate } from 'react-router-dom';

export default function Me() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('unknown');
    const [uuid, setUuid] = useState('unknown');
    const [created_at, setCreatedAt] = useState('unknown');
    useEffect(() => {
        async function fetchMe() {
            let _r = await ensureLoggedIn();
            if (_r == false) {
                navigate("/auth/login");
            }
            let r = await api.get('/auth/me');
            if (r.success) {
                console.log(r);
                setUsername(r.data.username);
                setUuid(r.data.id);
                setCreatedAt(r.data.createdat);
            } else {
                alert(r.error);
            };
        }
        fetchMe();
    }, [])


    return <div>
        <p>Username: {username}<br />UUID: {uuid}<br/>Created At: {created_at}</p>
        <button onClick={() => navigate('/')}>Home</button>
        <button onClick={() => { localStorage.removeItem("token"); navigate("/")}}>LogOut</button>
    </div>
}
