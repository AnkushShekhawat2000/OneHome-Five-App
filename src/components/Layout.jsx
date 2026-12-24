import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

const navigation = [
  { label: 'Home', path: '/', icon: 'home' },
  { label: 'Projects', path: '/projects', icon: 'projects' },
  { label: 'Clients', path: '/clients', icon: 'clients' },
  { label: 'Finance', path: '/finance', icon: 'finance' },
  { label: 'Hiring', path: '/hiring', icon: 'hiring' },
  { label: 'Sales', path: '/sales', icon: 'sales' },
  { label: 'Design System', path: '/design-system', icon: 'design' },
]

function Icon({ name }) {
  const icons = {
    home: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    projects: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 5V3h8v2M3 10h18" /></>,
    clients: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 4v2" /></>,
    finance: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M16 13h5M7 10h4M3 10h18M7 3h10" /></>,
    hiring: <><circle cx="12" cy="7" r="3" /><path d="M5 21v-3a7 7 0 0 1 14 0v3M18 8h3M19.5 6.5v3" /></>,
    sales: <><path d="M3 20V10M9 20V6M15 20v-7M21 20V3" /><path d="M3 20h18" /></>,
    design: <><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18c-2 0-3-1-3-2.5 0-1.2.8-2.2 1.8-2.8.7-.4 1.2-1.1 1.2-1.9 0-1.5-1.2-2.7-2.7-2.7H6.5A3.5 3.5 0 0 1 3 7.5" /><circle cx="8" cy="8" r=".8" fill="currentColor" stroke="none" /><circle cx="12" cy="6.5" r=".8" fill="currentColor" stroke="none" /></>,
  }

  return (
    <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

function Layout() {
  const [role, setRole] = useState('Admin')
  const location = useLocation()
  const currentPage = navigation.find((item) =>
    item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path),
  )?.label ?? 'Home'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="brand-name">nexus</span>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <label className="role-select">
            <span>Role</span>
            <select value={role} onChange={(event) => setRole(event.target.value)} aria-label="Select role">
              <option>Admin</option>
              <option>Editor</option>
            </select>
          </label>
          <button className="profile" type="button" aria-label="Open user profile">
            <span className="avatar">AS</span>
            <span className="profile-copy">
              <strong>Ankur Sharma</strong>
              <small>{role}</small>
            </span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
              <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
              <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
            </svg>
          </button>
        </div>
      </aside>

      <div className="workspace">
        <header className="header">
          <div className="breadcrumb" aria-label="Breadcrumb">
            <span>Workspace</span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="m6 3 5 5-5 5" />
            </svg>
            <strong>{currentPage}</strong>
          </div>
          <button className="header-profile" type="button" aria-label="Open user menu">
            <span className="avatar">AS</span>
          </button>
        </header>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
