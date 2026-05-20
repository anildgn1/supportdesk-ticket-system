import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center rounded-xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <aside className="hidden md:flex w-72 shrink-0 bg-slate-950 text-white min-h-screen flex-col">
      <div className="px-6 py-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight">SupportDesk</h1>
        <p className="text-sm text-slate-400 mt-1">
          Ticket Management System
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>

        <NavLink to="/tickets" className={linkClass}>
          Tickets
        </NavLink>

        <NavLink to="/tickets/new" className={linkClass}>
          Create Ticket
        </NavLink>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="rounded-2xl bg-slate-900 p-4">
          <p className="text-sm font-semibold text-white">Project Status</p>
          <p className="text-xs text-slate-400 mt-1">
            Full-stack MVP active
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;