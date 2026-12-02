import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { initialTasks } from '../data/appData'

const TaskContext = createContext(null)
const STORAGE_KEY = 'plumtask-tasks'

function readStoredTasks() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialTasks
  } catch {
    return initialTasks
  }
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(readStoredTasks)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const createTask = (task) => {
    const newTask = {
      ...task,
      id: `task-${Date.now()}`,
      status: task.status || 'todo',
      createdAt: new Date().toISOString().slice(0, 10),
      tags: task.tags || [],
    }
    setTasks((current) => [newTask, ...current])
    return newTask
  }

  const updateTask = (taskId, updates) => {
    setTasks((current) => current.map((task) => task.id === taskId ? { ...task, ...updates } : task))
  }

  const deleteTask = (taskId) => {
    setTasks((current) => current.filter((task) => task.id !== taskId))
  }

  const toggleTask = (taskId) => {
    setTasks((current) => current.map((task) => (
      task.id === taskId ? { ...task, status: task.status === 'done' ? 'todo' : 'done' } : task
    )))
  }

  const value = useMemo(() => ({ tasks, createTask, updateTask, deleteTask, toggleTask }), [tasks])
  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTasks() {
  const context = useContext(TaskContext)
  if (!context) throw new Error('useTasks must be used inside TaskProvider')
  return context
}
