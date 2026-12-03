import { useState } from 'react'
import axios from "axios"
import './Register.css'

function Register() {
    const [username, setUsername] = useState(localStorage.getItem("username") || "")
    const [password, setPassword] = useState("")

    if (username !== '') {
        window.location.href = '/dashboard/'
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            e.preventDefault()
            const newUser = {
                username,
                password
            }

            const res = await axios.post('http://127.0.0.1:5001/register', newUser)
            console.log("Registration success:", res.data)

        } catch (err) {
            console.error('Registration failed:', err)
        }
    }

    return (
        <div className='container'>
            <h2>Register</h2>
            <form id='register-form' onSubmit={handleSubmit}>
                <input type="text" id="username" name="username" placeholder='Username' onChange={(e) => setUsername(e.target.value)} value={username} />
                <input type="password" id="password" name="password" placeholder='Password' onChange={(e) => setPassword(e.target.value)} value={password} />
                <button type='submit'>Register</button>
            </form>
            <a href="/">Home</a>
        </div>
    )
}

export default Register