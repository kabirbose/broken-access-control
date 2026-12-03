import { useState, useEffect } from 'react'
import axios from "axios"
import './Login.css'

function Login() {
    const [username, setUsername] = useState(localStorage.getItem('username') || "")
    const [password, setPassword] = useState("")

    useEffect(() => {
        localStorage.setItem('username', username)
    }, [username, password])

    if (username !== '') {
        window.location.href = '/dashboard/'
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            e.preventDefault()
            const existingUser = {
                username,
                password
            }

            const res = await axios.post('http://127.0.0.1:5001/login', existingUser)
            console.log("Login success:", res.data)

            if (res.data.success) {
                window.location.href = '/dashboard/'
            }
            else {
                localStorage.clear("username", username)
                alert(res.data.message || 'Login failed')
            }

        } catch (err) {
            localStorage.clear("username", username)
            console.error('Login failed:', err)
        }
    }

    return (
        <div className='container'>
            <h2>Login</h2>
            <form id='login-form' onSubmit={handleSubmit}>
                <input type="text" id="username" name="username" placeholder='Username' onChange={(e) => setUsername(e.target.value)} value={username} />
                <input type="password" id="password" name="password" placeholder='Password' onChange={(e) => setPassword(e.target.value)} value={password} />
                <button type='submit'>Login</button>
            </form>
            <a href="/">Home</a>
        </div>
    )
}

export default Login