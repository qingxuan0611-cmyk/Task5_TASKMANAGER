import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/tasks')
      .then(response => setTasks(response.data))
      .catch(error => console.error("Error fetching data:", error))
  }, [])

  return (
    <div style={{ padding: '50px', fontFamily: 'sans-serif' }}>
      <h1>My Task Manager 🚀</h1>
      <ul>
        {tasks.map(task => (
          <li key={task.id} style={{ margin: '10px 0', fontSize: '18px' }}>
            <strong>{task.title}</strong> - {task.completed ? "✅ Done" : "⏳ Pending"}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App