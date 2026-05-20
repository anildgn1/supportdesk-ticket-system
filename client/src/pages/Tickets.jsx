import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

const Tickets = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await api.get("/tickets");
        setTickets(response.data.tickets);
      } catch (err) {
        setError("Tickets could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const searchValue = searchTerm.toLowerCase();

      const matchesSearch =
        ticket.title.toLowerCase().includes(searchValue) ||
        ticket.description.toLowerCase().includes(searchValue) ||
        ticket.category.toLowerCase().includes(searchValue) ||
        ticket.user_name.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || ticket.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || ticket.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tickets, searchTerm, statusFilter, priorityFilter]);

  const getStatusClass = (status) => {
    if (status === "Open") return "bg-blue-50 text-blue-700 ring-blue-600/20";
    if (status === "In Progress")
      return "bg-yellow-50 text-yellow-700 ring-yellow-600/20";
    if (status === "Resolved")
      return "bg-green-50 text-green-700 ring-green-600/20";
    if (status === "Closed")
      return "bg-slate-50 text-slate-700 ring-slate-600/20";
    return "bg-slate-50 text-slate-700 ring-slate-600/20";
  };

  const getPriorityClass = (priority) => {
    if (priority === "High") return "bg-red-50 text-red-700 ring-red-600/20";
    if (priority === "Medium")
      return "bg-orange-50 text-orange-700 ring-orange-600/20";
    if (priority === "Low")
      return "bg-green-50 text-green-700 ring-green-600/20";
    return "bg-slate-50 text-slate-700 ring-slate-600/20";
  };

  if (loading) {
    return (
      <Layout>
        <div className="bg-white rounded-2xl border border-slate-200 p-8">
          <p className="text-slate-600">Loading tickets...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Ticket Center
          </p>
          <h2 className="text-3xl font-bold text-slate-900 mt-1">Tickets</h2>
          <p className="text-slate-500 mt-1">
            {isAdmin
              ? "Search, filter and manage all support requests."
              : "Search and track your own support requests."}
          </p>
        </div>

        <Link
          to="/tickets/new"
          className="inline-flex justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
        >
          Create Ticket
        </Link>
      </div>

      {error && (
        <div className="mb-6 rounded-xl bg-red-50 text-red-700 px-4 py-3">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
              Search
            </label>
            <input
              type="text"
              placeholder="Search by title, description, category or user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
              Priority
            </label>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-800">
              {filteredTickets.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-800">
              {tickets.length}
            </span>{" "}
            tickets
          </p>

          {(searchTerm || statusFilter !== "All" || priorityFilter !== "All") && (
            <button
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("All");
                setPriorityFilter("All");
              }}
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredTickets.length === 0 ? (
          <div className="p-10 text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
              <span className="text-2xl">?</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">
              No tickets found
            </h3>
            <p className="text-slate-500 mt-1">
              Try changing the filters or create a new ticket.
            </p>
            <Link
              to="/tickets/new"
              className="inline-flex mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
            >
              Create Ticket
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredTickets.map((ticket) => (
              <Link
                key={ticket.id}
                to={`/tickets/${ticket.id}`}
                className="block p-6 hover:bg-slate-50 transition"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-xs font-semibold text-slate-400">
                        #{ticket.id}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusClass(
                          ticket.status
                        )}`}
                      >
                        {ticket.status}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${getPriorityClass(
                          ticket.priority
                        )}`}
                      >
                        {ticket.priority}
                      </span>

                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        {ticket.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900 truncate">
                      {ticket.title}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                      {ticket.description}
                    </p>
                  </div>

                  <div className="shrink-0 lg:text-right">
                    <p className="text-sm font-semibold text-slate-700">
                      {ticket.user_name}
                    </p>
                    <p className="text-sm text-slate-400 mt-1">
                      {new Date(ticket.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Tickets;