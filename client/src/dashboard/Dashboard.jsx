import './Dashboard.css'

function Dashboard() {
    const username = localStorage.getItem("username") || ''

    const handleLogout = () => {
        localStorage.removeItem("username")
        window.location.reload()
    }

    if (username === '') {
        return (
            <div className='container'>
                <p>Please <a href='/login/'>login</a> first.</p>
            </div>
        )
    }
    else {
        return (
            <div>
                <header>
                    <button type='button' onClick={handleLogout}>Logout</button>
                </header>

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
            </div>
        )
    }
}


export default Dashboard