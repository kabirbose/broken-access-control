import { useState, useEffect } from 'react'
import axios from "axios"
import './Dashboard.css'

function Dashboard() {
    const [taskName, setTaskName] = useState("")
    const [taskDescription, setTaskDescription] = useState("")
    const [tasks, setTasks] = useState([])
    const username = localStorage.getItem("username") || ''

    const fetchTasks = () => {
        if (!username) return
        axios.get('http://127.0.0.1:5001/tasks', { params: { username } })
            .then((res) => {
                if (res.data.success) setTasks(res.data.tasks)
            })
            .catch((err) => console.error("Failed to fetch tasks:", err))
    }

    useEffect(() => {
        if (!username) return
        axios.get('http://127.0.0.1:5001/tasks', { params: { username } })
            .then((res) => {
                if (res.data.success) setTasks(res.data.tasks)
            })
            .catch((err) => console.error("Failed to fetch tasks:", err))
    }, [username])

    const handleLogout = () => {
        localStorage.removeItem("username")
        window.location.reload()
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post('http://127.0.0.1:5001/tasks', {
                username,
                taskName,
                taskDescription
            })
            if (res.data.success) {
                setTaskName("")
                setTaskDescription("")
                fetchTasks()
            }
        } catch (err) {
            console.error("Failed to add task:", err)
        }
    }

    if (username === '') {
        return (
            <div className='container'>
                <p>Please <a href='/login/'>login</a> first.</p>
            </div>
        )
    }

    return (
        <div>
            <header>
                <button type='button' onClick={handleLogout}>Logout</button>
            </header>

            <div className='container'>
                <h1>Welcome to the dashboard, {username}</h1>

                <form id='task-form' onSubmit={handleSubmit}>
                    <input id='task-name' type='text' placeholder='Task name' value={taskName} onChange={(e) => setTaskName(e.target.value)} />
                    <input id='task-description' type='text' placeholder='Description' value={taskDescription} onChange={(e) => setTaskDescription(e.target.value)} />
                    <button type='submit'>Add</button>
                </form>

                <table id='task-table'>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Task</th>
                            <th>Description</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task) => (
                            <tr key={task.id}>
                                <td>{task.id}</td>
                                <td>{task.name}</td>
                                <td>{task.description}</td>
                                <td>{task.created_at}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Dashboard
