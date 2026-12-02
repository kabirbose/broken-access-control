import { useState } from 'react'
import './Dashboard.css'

function Dashboard() {
    const [username, setUsername] = useState(localStorage.getItem("username") || '')

    if (username === '') {
        return (
            <div className='container'>
                <h1>Unauthorized access! Please log in.</h1>
            </div>
        )
    }
    else {
        return (
            <div className='container'>
                <h1>Welcome to the dashboard, {username}</h1>
            </div>
        )
    }
}


export default Dashboard