import { NavLink, Outlet } from 'react-router-dom'
import { RiArrowRightLine, RiCalendarTodoLine, RiLogoutBoxRLine } from '@remixicon/react'
import { APP_META, NAV_ITEMS, SECONDARY_NAV_ITEMS } from '../data/appData'

function SidebarLink({ item }) {
  const Icon = item.icon
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
    >
      <Icon size={19} strokeWidth={1.7} />
      <span>{item.label}</span>
    </NavLink>
  )
}

export default function Layout() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <aside className="sidebar-shell">
        <div className="sidebar-brand">
          <div className="brand-mark"><RiCalendarTodoLine size={20} /></div>
          <div>
            <p className="brand-name">{APP_META.name}</p>
            <p className="brand-caption">Simple task tracking</p>
          </div>
        </div>

        <div className="sidebar-section-label">Workspace</div>
        <nav className="space-y-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => <SidebarLink key={item.to} item={item} />)}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-section-label">Account</div>
          <nav className="space-y-1" aria-label="Secondary navigation">
            {SECONDARY_NAV_ITEMS.map((item) => <SidebarLink key={item.to} item={item} />)}
            <NavLink to="/login" className="sidebar-link">
              <RiLogoutBoxRLine size={19} strokeWidth={1.7} />
              <span>Log out</span>
            </NavLink>
          </nav>
          <div className="profile-card">
            <div className="avatar avatar-dark">IM</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">Ian Michael</p>
              <p className="truncate text-xs text-ink/55">Personal workspace</p>
            </div>
            <RiArrowRightLine size={16} className="text-ink/35" />
          </div>
        </div>
      </aside>

      <main className="main-shell">
        <Outlet />
      </main>
    </div>
  )
}
