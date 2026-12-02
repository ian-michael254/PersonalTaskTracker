import { useState } from 'react'
import { Link, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { RiLoginBoxLine, RiArrowRightLine } from '@remixicon/react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import TaskModal from './components/TaskModal'
import { useTasks } from './context/TaskContext'
import Dashboard from './pages/Dashboard'
import TasksPage from './pages/TasksPage'
import TaskDetailPage from './pages/TaskDetailPage'
import CalendarPage from './pages/CalendarPage'
import WorkspacePage from './pages/WorkspacePage'
import AuthPage from './pages/AuthPage'

function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const { createTask, updateTask } = useTasks()

  const openCreateTask = () => { setEditingTask(null); setModalOpen(true); setMobileOpen(false) }
  const openEditTask = (task) => { setEditingTask(task); setModalOpen(true) }
  const closeModal = () => { setModalOpen(false); setEditingTask(null) }
  const submitTask = (task) => { editingTask ? updateTask(editingTask.id, task) : createTask(task); closeModal() }

  return <div className="min-h-screen bg-cloud lg:flex">
    <Sidebar onCreateTask={openCreateTask} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    <div className="min-w-0 flex-1">
      <Topbar onMenu={() => setMobileOpen(true)} />
      <main className="mx-auto max-w-[1500px] p-5 lg:p-10"><Outlet context={{ openCreateTask, openEditTask }} /></main>
    </div>
    <TaskModal open={modalOpen} task={editingTask} onSubmit={submitTask} onClose={closeModal} />
  </div>
}

export default function App() {
  return <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="tasks" element={<TasksPage />} />
      <Route path="tasks/:taskId" element={<TaskDetailPage />} />
      <Route path="calendar" element={<CalendarPage />} />
      <Route path="workspace" element={<WorkspacePage />} />
    </Route>
    <Route path="login" element={<AuthPage mode="login" />} />
    <Route path="signup" element={<AuthPage mode="signup" />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
}

export function AuthFooterLink({ mode }) {
  return <Link to={mode === 'login' ? '/signup' : '/login'} className="flex items-center justify-center gap-1 text-xs font-bold text-plum-600 hover:text-plum-800">{mode === 'login' ? 'Need an account? Create one' : 'Already have a workspace? Log in'} <RiArrowRightLine size={14} /></Link>
}

export function AuthBrand() {
  return <Link to="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-[14px] bg-plum-600 font-display text-xl text-white shadow-[0_6px_0_#503451]">P</span><span><span className="block font-display text-2xl leading-none text-plum-800">Plumtask</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.2em] text-plum-400">Make room for work</span></span></Link>
}

export function AuthIcon() { return <RiLoginBoxLine size={18} /> }
