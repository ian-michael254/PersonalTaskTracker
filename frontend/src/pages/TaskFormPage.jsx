import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { RiDeleteBinLine, RiInformationLine } from '@remixicon/react'
import PageHeader from '../components/PageHeader'
import { getInitials, STATUS_META } from '../data/appData'

const EMPTY_TASK = {
  title: '',
  description: '',
  project: '',
  assignee: 'Ian Michael',
  dueDate: '',
  status: 'backlog',
  priority: 'medium',
  tags: [],
}

export default function TaskFormPage({ tasks, onCreate, onUpdate, onDelete }) {
  const navigate = useNavigate()
  const { taskId } = useParams()
  const existingTask = useMemo(() => tasks.find((task) => task.id === taskId), [taskId, tasks])
  const isEditing = Boolean(existingTask)
  const [form, setForm] = useState(existingTask || EMPTY_TASK)
  const [tagInput, setTagInput] = useState('')

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function addTag(event) {
    if (event.key !== 'Enter') return
    event.preventDefault()
    const nextTag = tagInput.trim()
    if (nextTag && !form.tags.includes(nextTag)) updateField('tags', [...form.tags, nextTag])
    setTagInput('')
  }

  function removeTag(tagToRemove) {
    updateField('tags', form.tags.filter((tag) => tag !== tagToRemove))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.title.trim()) return
    const task = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      project: form.project.trim() || 'Personal',
      assignee: form.assignee.trim() || 'Ian Michael',
      initials: getInitials(form.assignee.trim() || 'Ian Michael'),
    }
    if (isEditing) onUpdate(taskId, task)
    else onCreate(task)
    navigate('/tasks')
  }

  function handleDelete() {
    if (isEditing && window.confirm(`Delete “${existingTask.title}”? This cannot be undone.`)) {
      onDelete(taskId)
      navigate('/tasks')
    }
  }

  if (taskId && !existingTask) {
    return <div className="content-wrap"><PageHeader backTo="/tasks" eyebrow="Workspace / Tasks" title="Task not found" description="This task may have already been removed." /></div>
  }

  return (
    <div className="content-wrap content-wrap-narrow">
      <PageHeader backTo="/tasks" eyebrow={isEditing ? 'Workspace / Tasks / Edit' : 'Workspace / Tasks / New'} title={isEditing ? 'Edit task' : 'New task'} description={isEditing ? 'Update the details so the work stays current.' : 'Capture the next piece of work while it is clear.'} />
      <form className="panel task-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <div className="form-section-heading"><span className="form-step">01</span><div><h2 className="form-section-title">The essentials</h2><p className="form-section-copy">Give this task enough context to move without a meeting.</p></div></div>
          <div className="form-grid">
            <label className="field field-span-2"><span>Task title <b>*</b></span><input autoFocus required value={form.title} onChange={(event) => updateField('title', event.target.value)} placeholder="e.g. Prepare the customer update" /></label>
            <label className="field field-span-2"><span>Description</span><textarea value={form.description} onChange={(event) => updateField('description', event.target.value)} placeholder="What does done look like?" rows="4" /></label>
            <label className="field"><span>Project</span><input value={form.project} onChange={(event) => updateField('project', event.target.value)} placeholder="e.g. Website refresh" /></label>
            <label className="field"><span>Assignee</span><input value={form.assignee} onChange={(event) => updateField('assignee', event.target.value)} placeholder="e.g. Ian Michael" /></label>
          </div>
        </div>

        <div className="form-section">
          <div className="form-section-heading"><span className="form-step">02</span><div><h2 className="form-section-title">Plan the handoff</h2><p className="form-section-copy">A little structure makes the next action obvious.</p></div></div>
          <div className="form-grid">
            <label className="field"><span>Due date</span><input type="date" value={form.dueDate} onChange={(event) => updateField('dueDate', event.target.value)} /></label>
            <label className="field"><span>Priority</span><select value={form.priority} onChange={(event) => updateField('priority', event.target.value)}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
            <label className="field"><span>Status</span><select value={form.status} onChange={(event) => updateField('status', event.target.value)}>{Object.entries(STATUS_META).map(([key, meta]) => <option value={key} key={key}>{meta.label}</option>)}</select></label>
            <label className="field"><span>Tags</span><input value={tagInput} onChange={(event) => setTagInput(event.target.value)} onKeyDown={addTag} placeholder="Type a tag and press Enter" /></label>
          </div>
          <div className="tag-row">
            {form.tags.map((tag) => <button type="button" className="form-tag" key={tag} onClick={() => removeTag(tag)}>{tag} <span>×</span></button>)}
            {form.tags.length === 0 && <span className="field-help">Optional. Tags help you find this task later.</span>}
          </div>
        </div>

        <div className="form-footer">
          <div className="form-note"><RiInformationLine size={17} /><span>Changes are saved to this browser only.</span></div>
          <div className="form-actions">
            {isEditing && <button type="button" className="button button-danger-quiet" onClick={handleDelete}><RiDeleteBinLine size={17} /> Delete</button>}
            <button type="button" className="button button-quiet" onClick={() => navigate('/tasks')}>Cancel</button>
            <button type="submit" className="button button-primary">{isEditing ? 'Save changes' : 'Create task'}</button>
          </div>
        </div>
      </form>
    </div>
  )
}
