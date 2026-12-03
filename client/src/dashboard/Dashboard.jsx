import { useState } from 'react'
import './Dashboard.css'

function Dashboard() {
    const [username, setUsername] = useState(localStorage.getItem("username") || '')
    const [entries, setEntries] = useState([])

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

                <form id='task-form'>
                    <input id='task-name' type='text'></input>
                    <input id='task-date' type='date'></input>
                    <button type='submit'>Add</button>
                </form>

                <table id='task-table'>
                    <tr>
                        <th>ID</th>
                        <th>Task</th>
                        <th>Date</th>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>Test</td>
                        <td>02/20/2004</td>
                    </tr>
                </table>
            </div>
        )
    }
}


export default Dashboard