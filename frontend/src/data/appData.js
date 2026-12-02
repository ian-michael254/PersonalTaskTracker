export const currentUser = {
  name: 'Ian Smith',
  initials: 'IS',
  role: 'Product manager',
  greeting: 'Good morning, Ian',
}

export const categories = [
  { id: 'all', label: 'All work', color: '#774D78' },
  { id: 'design', label: 'Design', color: '#ed9b82' },
  { id: 'product', label: 'Product', color: '#b9d9ca' },
  { id: 'writing', label: 'Writing', color: '#f2c978' },
]

export const initialTasks = [
  {
    id: 'task-brand-audit',
    title: 'Finish brand voice audit',
    description: 'Pull the strongest phrases from the interview notes and shape them into a one-page voice guide.',
    category: 'writing',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-12-04',
    estimate: '45 min',
    project: 'Field Notes',
    tags: ['voice', 'strategy'],
    createdAt: '2026-11-29',
  },
  {
    id: 'task-mobile-flow',
    title: 'Review mobile onboarding flow',
    description: 'Check the new route from first tap to saved preference. Leave a crisp list of friction points.',
    category: 'product',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-12-05',
    estimate: '1 hr',
    project: 'Northstar app',
    tags: ['mobile', 'review'],
    createdAt: '2026-11-30',
  },
  {
    id: 'task-team-sync',
    title: 'Prep Friday team sync',
    description: 'Gather wins, open questions, and the three decisions we need to make together.',
    category: 'product',
    status: 'todo',
    priority: 'low',
    dueDate: '2026-12-05',
    estimate: '30 min',
    project: 'Studio rituals',
    tags: ['team', 'weekly'],
    createdAt: '2026-11-27',
  },
  {
    id: 'task-homepage',
    title: 'Polish homepage case study',
    description: 'Tighten the opening paragraph and add the small proof point from the latest customer call.',
    category: 'design',
    status: 'done',
    priority: 'medium',
    dueDate: '2026-12-02',
    estimate: '1.5 hr',
    project: 'Website refresh',
    tags: ['case study', 'web'],
    createdAt: '2026-11-24',
  },
  {
    id: 'task-research',
    title: 'Map the quiet moments',
    description: 'Turn field notes into a simple journey map with room for observations and opportunities.',
    category: 'design',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-12-07',
    estimate: '2 hr',
    project: 'Field Notes',
    tags: ['research', 'journey'],
    createdAt: '2026-11-28',
  },
  {
    id: 'task-launch-notes',
    title: 'Write launch notes',
    description: 'Make the release feel human: what changed, why it matters, and what to try first.',
    category: 'writing',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-12-08',
    estimate: '1 hr',
    project: 'Northstar app',
    tags: ['launch', 'copy'],
    createdAt: '2026-11-26',
  },
]

export const projects = [
  { id: 'field-notes', name: 'Field Notes', count: 2, accent: '#ed9b82', shape: 'circle' },
  { id: 'northstar', name: 'Northstar app', count: 2, accent: '#b9d9ca', shape: 'square' },
  { id: 'studio', name: 'Studio rituals', count: 1, accent: '#f2c978', shape: 'diamond' },
  { id: 'website', name: 'Website refresh', count: 1, accent: '#cfb3cf', shape: 'circle' },
]

export const teammates = [
  { name: 'Maya Chen', initials: 'MC', color: '#774D78', role: 'Creative lead' },
  { name: 'Theo Park', initials: 'TP', color: '#ed9b82', role: 'Product designer' },
  { name: 'Nia Brooks', initials: 'NB', color: '#b9d9ca', role: 'Content strategist' },
]

export const upcomingEvents = [
  { id: 'event-1', time: '09:30', label: 'Quiet planning', detail: 'Personal focus block', color: '#774D78' },
  { id: 'event-2', time: '11:00', label: 'Design critique', detail: 'Northstar app · 45 min', color: '#ed9b82' },
  { id: 'event-3', time: '14:00', label: 'Team sync', detail: 'Studio rituals · 30 min', color: '#b9d9ca' },
  { id: 'event-4', time: '16:30', label: 'Inbox clear-out', detail: 'Personal focus block', color: '#f2c978' },
]

export const weekDays = [
  { day: 'Mon', date: '30', muted: true },
  { day: 'Tue', date: '01', muted: true },
  { day: 'Wed', date: '02', active: true },
  { day: 'Thu', date: '03' },
  { day: 'Fri', date: '04' },
  { day: 'Sat', date: '05' },
  { day: 'Sun', date: '06' },
]

export const statCopy = {
  completed: 'A little momentum goes a long way.',
  focus: 'Two deep-work blocks are waiting for you.',
  open: 'Keep the list light. Keep the work moving.',
}
