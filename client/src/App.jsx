import './App.css'
import { useState } from 'react'
import axios from "axios"

function App() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      e.preventDefault()
      const newUser = {
        username,
        password
      }

      const res = await axios.post('http://127.0.0.1:5000/register', newUser)
      console.log("Registration success:", res.data)

    } catch (err) {
      console.error('Registration failed:', err)
    }
  }

  return (
    <>
      <h1>Hello from Client!</h1>

      <div>
        <h2>Register</h2>
        <form id='register-form' onSubmit={handleSubmit}>
          <input type="text" id="username" name="username" placeholder='Username' onChange={(e) => setUsername(e.target.value)} value={username} />
          <input type="password" id="password" name="password" placeholder='Password' onChange={(e) => setPassword(e.target.value)} value={password} />
          <button type='submit'>Register</button>
        </form>
      </div>

    </>
  )
}

export default App
