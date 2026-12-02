import { useState } from 'react'
import { Menu, Plus, Sparkles, X } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import TaskFormModal from './TaskFormModal'

function Layout({ tasks, taskActions }) {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const openCreate = () => {
    setEditingTask(null)
    setIsFormOpen(true)
  }

  const openEdit = (task) => {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  const closeForm = () => {
    setIsFormOpen(false)
    setEditingTask(null)
  }

  const handleSubmit = (values) => {
    if (editingTask) {
      taskActions.updateTask(editingTask.id, values)
    } else {
      taskActions.createTask(values)
    }
    closeForm()
  }

  return (
    <div className="min-h-screen bg-transparent text-ink">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <Sidebar onCreate={openCreate} mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />

        <main className="min-w-0 flex-1 px-4 pb-10 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex items-center justify-between border-b border-slate-200/70 py-4 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="focus-ring rounded-xl p-2 text-navy transition hover:bg-white"
                aria-label="Open navigation"
              >
                <Menu size={22} />
              </button>
              <div className="flex items-center gap-2 text-sm font-extrabold text-navy">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-navy text-white shadow-lift"><Sparkles size={16} /></span>
                taskflow
              </div>
              <button
                type="button"
                onClick={openCreate}
                className="focus-ring grid h-9 w-9 place-items-center rounded-xl bg-rose text-white shadow-lift transition hover:-translate-y-0.5"
                aria-label="Create task"
              >
                <Plus size={18} />
              </button>
            </div>

            <Topbar onCreate={openCreate} />
            <Outlet context={{ tasks, ...taskActions, onEdit: openEdit, onCreate: openCreate }} />
          </div>
        </main>
      </div>

      {mobileNavOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          className="fixed inset-0 z-30 bg-navy/25 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <TaskFormModal
        open={isFormOpen}
        task={editingTask}
        onClose={closeForm}
        onSubmit={handleSubmit}
      />
    </div>
  )
}

export default Layout
