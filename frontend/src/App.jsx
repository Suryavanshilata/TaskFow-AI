import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')

  const API_URL = 'http://127.0.0.1:8000/tasks'

// Fetch tasks
useEffect(() => {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => setTasks(data))
    .catch(err => console.error(err))
}, [])

// Add task
const handleAddTask = () => {
  fetch(`${API_URL}?title=${encodeURIComponent(newTask)}`, { method: 'POST' })
    .then(res => res.json())
    .then(task => setTasks([...tasks, task]))
    .catch(err => console.error(err))
  setNewTask('')
}

// Complete task
const handleCompleteTask = (id) => {
  fetch(`${API_URL}/${id}`, { method: 'PUT' })
    .then(res => res.json())
    .then(updatedTask => {
      setTasks(tasks.map(t => t.id === id ? updatedTask : t))
    })
}

// Delete task
const handleDeleteTask = (id) => {
  fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    .then(() => setTasks(tasks.filter(t => t.id !== id)))
}


  return (
    <div className="App">
      <h1>Task Board</h1>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? 'completed' : ''}>
            <span>{task.title}</span>
            <div className="task-actions">
              <button onClick={() => handleCompleteTask(task.id)}>
                {task.completed ? 'Undo' : 'Complete'}
              </button>
              <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
