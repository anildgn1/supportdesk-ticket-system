import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-20">
      <div className="px-6 lg:px-8 py-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Help Desk Platform
          </p>
          <h2 className="text-xl font-bold text-slate-900">
            Welcome back, {user?.name?.split(" ")[0] || "User"}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/tickets/new"
            className="hidden sm:inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
          >
            New Ticket
          </Link>

          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-slate-800">{user?.name}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
          </div>

          <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="md:hidden px-4 pb-4 flex gap-2 overflow-x-auto">
        <Link
          to="/dashboard"
          className="shrink-0 rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
        >
          Dashboard
        </Link>
        <Link
          to="/tickets"
          className="shrink-0 rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
        >
          Tickets
        </Link>
        <Link
          to="/tickets/new"
          className="shrink-0 rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
        >
          Create
        </Link>
      </div>
    </header>
  );
};

export default Navbar;