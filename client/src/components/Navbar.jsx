import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="app-navbar">
      <div className="nav-brand">
        <NavLink to="/topics" className="logo-link">
          DSA_SHEET
        </NavLink>
      </div>
      <nav className="nav-tabs" aria-label="Main navigation">
        <NavLink
          to="/profile"
          className={({ isActive }) => `nav-tab${isActive ? " active" : ""}`}
        >
          Profile
        </NavLink>
        <NavLink
          to="/topics"
          className={({ isActive }) => `nav-tab${isActive ? " active" : ""}`}
        >
          Topics
        </NavLink>
        <NavLink
          to="/progress"
          className={({ isActive }) => `nav-tab${isActive ? " active" : ""}`}
        >
          Progress
        </NavLink>
      </nav>
    </header>
  );
}
