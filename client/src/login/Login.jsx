import { useState } from 'react'
import axios from "axios"
import './Login.css'

function Login() {
    const loggedInUser = localStorage.getItem("username") || ""
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const existingUser = {
                username,
                password
            }
            const res = await axios.post('http://127.0.0.1:5001/login', existingUser)
            console.log("Login success:", res.data)

            if (res.data.success) {
                localStorage.setItem("username", username)
                window.location.href = '/dashboard/'
            }
            else {
                localStorage.removeItem("username")
                alert(res.data.message || 'Login failed')
            }
        } catch (err) {
            localStorage.removeItem("username")
            console.error('Login failed:', err)
        }
    }

    if (loggedInUser !== '') {
        return (
            <div className='container'>
                <p>You are already logged in, {loggedInUser}. Visit your <a href='/dashboard/'>dashboard.</a></p>
            </div>
        )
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