import { useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'

const STORAGE_KEY = 'taskflow.tasks'

const seedTasks = [
  {
    id: 'welcome-1',
    title: 'Map out the week',
    details: 'Choose three outcomes that would make this week feel meaningful.',
    category: 'Planning',
    priority: 'High',
    dueDate: '2026-12-03',
    completed: false,
    createdAt: '2026-12-01T08:20:00.000Z'
  },
  {
    id: 'welcome-2',
    title: 'Reply to project notes',
    details: 'Close the loop on the product feedback thread from yesterday.',
    category: 'Work',
    priority: 'Medium',
    dueDate: '2026-12-04',
    completed: false,
    createdAt: '2026-12-01T09:45:00.000Z'
  },
  {
    id: 'welcome-3',
    title: 'Book a reset hour',
    details: 'Keep one hour open for a walk, a good meal, or absolutely nothing.',
    category: 'Wellbeing',
    priority: 'Low',
    dueDate: '2026-12-06',
    completed: true,
    createdAt: '2026-11-30T15:30:00.000Z'
  },
  {
    id: 'welcome-4',
    title: 'Review monthly budget',
    details: 'Scan subscriptions and move the leftover amount into savings.',
    category: 'Personal',
    priority: 'Medium',
    dueDate: '2026-12-08',
    completed: false,
    createdAt: '2026-11-29T12:10:00.000Z'
  }
]

function loadTasks() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : seedTasks
  } catch {
    return seedTasks
  }
}

function createTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // The tracker still works for the current session if storage is unavailable.
    }
  }, [tasks])

  const taskActions = useMemo(
    () => ({
      createTask: (task) => {
        setTasks((current) => [
          {
            ...task,
            id: createTaskId(),
            createdAt: new Date().toISOString(),
            completed: false
          },
          ...current
        ])
      },
      updateTask: (id, changes) => {
        setTasks((current) => current.map((task) => (task.id === id ? { ...task, ...changes } : task)))
      },
      deleteTask: (id) => {
        setTasks((current) => current.filter((task) => task.id !== id))
      },
      toggleTask: (id) => {
        setTasks((current) => current.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
      }
    }),
    []
  )

  return (
    <Routes>
      <Route element={<Layout tasks={tasks} taskActions={taskActions} />}>
        <Route index element={<Dashboard view="all" />} />
        <Route path="active" element={<Dashboard view="active" />} />
        <Route path="completed" element={<Dashboard view="completed" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
