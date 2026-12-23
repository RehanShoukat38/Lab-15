import { NavLink, Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand">
            <span className="brand-dot" />
            <span>BugTracker</span>
          </Link>
          <nav className="nav-links" aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/bugs"
              end
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              Bugs
            </NavLink>
            <NavLink
              to="/bugs/new"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              Report Bug
            </NavLink>
            <NavLink
              to="/board"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              Sprint Board
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
