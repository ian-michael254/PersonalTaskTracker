import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { SEED_TASKS } from './data/appData'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import TaskFormPage from './pages/TaskFormPage'
import TasksPage from './pages/TasksPage'

const STORAGE_KEY = 'taskflow.tasks'

function loadTasks() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : SEED_TASKS
  } catch {
    return SEED_TASKS
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function createTask(task) {
    setTasks((current) => [{ ...task, id: `task-${Date.now()}`, createdAt: new Date().toISOString() }, ...current])
  }

  function updateTask(id, changes) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, ...changes } : task))
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/signup" element={<AuthPage mode="signup" />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage tasks={tasks} />} />
        <Route path="/tasks" element={<TasksPage tasks={tasks} onDelete={deleteTask} onStatusChange={(id, status) => updateTask(id, { status })} />} />
        <Route path="/tasks/new" element={<TaskFormPage tasks={tasks} onCreate={createTask} onUpdate={updateTask} onDelete={deleteTask} />} />
        <Route path="/tasks/:taskId/edit" element={<TaskFormPage tasks={tasks} onCreate={createTask} onUpdate={updateTask} onDelete={deleteTask} />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  )
}
