import {
  RiAddLine,
  RiDashboardLine,
  RiListCheck3,
} from '@remixicon/react'

export const APP_META = {
  name: 'Taskflow',
  tagline: 'Work, made visible.',
  description: 'A clear place for the work that moves the week forward.',
}

export const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: RiDashboardLine },
  { label: 'All tasks', to: '/tasks', icon: RiListCheck3 },
]

export const SECONDARY_NAV_ITEMS = []

export const ACTIONS = {
  newTask: { label: 'New task', to: '/tasks/new', icon: RiAddLine },
}

export const STATUS_META = {
  backlog: { label: 'Backlog', tone: 'slate', dot: '#7C8A89' },
  'in-progress': { label: 'In progress', tone: 'green', dot: '#2A835F' },
  review: { label: 'In review', tone: 'amber', dot: '#C6842F' },
  done: { label: 'Done', tone: 'dark', dot: '#12544F' },
}

export const PRIORITY_META = {
  low: { label: 'Low', tone: 'slate' },
  medium: { label: 'Medium', tone: 'amber' },
  high: { label: 'High', tone: 'red' },
}

export const SEED_TASKS = [
  {
    id: 'task-001',
    title: 'Map the onboarding journey',
    description: 'Outline the first-run experience and document the moments that need a human touch.',
    project: 'Website refresh',
    assignee: 'Maya Chen',
    initials: 'MC',
    dueDate: '2026-12-04',
    status: 'in-progress',
    priority: 'high',
    tags: ['Research', 'Planning'],
    createdAt: '2026-11-28T09:30:00.000Z',
  },
  {
    id: 'task-002',
    title: 'Review the new copy deck',
    description: 'Give the landing page headlines a final read before the content handoff.',
    project: 'Website refresh',
    assignee: 'Ian Michael',
    initials: 'IM',
    dueDate: '2026-12-05',
    status: 'review',
    priority: 'medium',
    tags: ['Copy'],
    createdAt: '2026-11-29T13:15:00.000Z',
  },
  {
    id: 'task-003',
    title: 'Prepare December editorial calendar',
    description: 'Turn the approved topics into a simple publishing rhythm for the team.',
    project: 'Content',
    assignee: 'Noah Williams',
    initials: 'NW',
    dueDate: '2026-12-07',
    status: 'backlog',
    priority: 'low',
    tags: ['Content', 'Planning'],
    createdAt: '2026-11-30T10:45:00.000Z',
  },
  {
    id: 'task-004',
    title: 'Ship the navigation update',
    description: 'Close out the navigation changes and note any follow-up work for the next cycle.',
    project: 'Product',
    assignee: 'Maya Chen',
    initials: 'MC',
    dueDate: '2026-12-02',
    status: 'done',
    priority: 'high',
    tags: ['Build'],
    createdAt: '2026-11-25T08:00:00.000Z',
  },
  {
    id: 'task-005',
    title: 'Collect customer call notes',
    description: 'Summarise the recurring themes from this week’s customer conversations.',
    project: 'Research',
    assignee: 'Ian Michael',
    initials: 'IM',
    dueDate: '2026-12-09',
    status: 'backlog',
    priority: 'medium',
    tags: ['Research'],
    createdAt: '2026-12-01T15:20:00.000Z',
  },
]

export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export function formatDate(dateString, options = {}) {
  if (!dateString) return 'No due date'
  const date = new Date(`${dateString}T12:00:00`)
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(date)
}

export function formatLongDate(dateString) {
  if (!dateString) return 'No due date'
  const date = new Date(`${dateString}T12:00:00`)
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}
