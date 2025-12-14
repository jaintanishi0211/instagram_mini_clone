import { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';


export default function Register() {
const [username, setUsername] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const navigate = useNavigate();


const register = async () => {
await API.post('/auth/register', { username, email, password });
navigate('/');
};


return (
<div>
<h2>Register</h2>
<input placeholder="Username" onChange={e => setUsername(e.target.value)} />
<input placeholder="Email" onChange={e => setEmail(e.target.value)} />
<input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
<button onClick={register}>Signup</button>
</div>
);
}