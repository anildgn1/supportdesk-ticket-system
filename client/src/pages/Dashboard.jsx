import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import api from "../api/axios";
import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [stats, setStats] = useState({
    totalTickets: 0,
    openTickets: 0,
    inProgressTickets: 0,
    resolvedTickets: 0,
    highPriorityTickets: 0,
  });

  const [recentTickets, setRecentTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getStatusClass = (status) => {
    if (status === "Open") return "bg-blue-100 text-blue-700";
    if (status === "In Progress") return "bg-yellow-100 text-yellow-700";
    if (status === "Resolved") return "bg-green-100 text-green-700";
    if (status === "Closed") return "bg-slate-100 text-slate-700";
    return "bg-slate-100 text-slate-700";
  };

  const getPriorityClass = (priority) => {
    if (priority === "High") return "bg-red-100 text-red-700";
    if (priority === "Medium") return "bg-orange-100 text-orange-700";
    if (priority === "Low") return "bg-green-100 text-green-700";
    return "bg-slate-100 text-slate-700";
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsResponse, ticketsResponse] = await Promise.all([
          api.get("/dashboard/stats"),
          api.get("/tickets"),
        ]);

        setStats(statsResponse.data);
        setRecentTickets(ticketsResponse.data.tickets.slice(0, 5));
      } catch (err) {
        setError("Dashboard data could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statusChartData = [
    { name: "Open", value: stats.openTickets },
    { name: "In Progress", value: stats.inProgressTickets },
    { name: "Resolved", value: stats.resolvedTickets },
  ];

  const priorityChartData = [
    { name: "High Priority", value: stats.highPriorityTickets },
    {
      name: "Other Tickets",
      value: Math.max(stats.totalTickets - stats.highPriorityTickets, 0),
    },
  ];

  if (loading) {
    return (
      <Layout>
        <p className="text-slate-600">Loading dashboard...</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Dashboard</h2>
          <p className="text-slate-500 mt-1">
            {isAdmin
              ? "Overview of all support ticket activity"
              : "Overview of your support ticket activity"}
          </p>
        </div>

        <Link
          to="/tickets/new"
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
        >
          Create Ticket
        </Link>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 text-red-700 px-4 py-3">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mb-8">
        <StatCard
          title="Total Tickets"
          value={stats.totalTickets}
          subtitle={isAdmin ? "All tickets" : "Your tickets"}
        />
        <StatCard
          title="Open"
          value={stats.openTickets}
          subtitle="Waiting for action"
        />
        <StatCard
          title="In Progress"
          value={stats.inProgressTickets}
          subtitle="Currently handled"
        />
        <StatCard
          title="Resolved"
          value={stats.resolvedTickets}
          subtitle="Completed tickets"
        />
        <StatCard
          title="High Priority"
          value={stats.highPriorityTickets}
          subtitle="Urgent tickets"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-slate-900">
              Ticket Status Overview
            </h3>
            <p className="text-sm text-slate-500">
              Distribution of tickets by current workflow status
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusChartData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-slate-900">
              Priority Focus
            </h3>
            <p className="text-sm text-slate-500">
              High priority ratio in all tickets
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityChartData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {priorityChartData.map((entry) => (
                    <Cell key={entry.name} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Recent Tickets
            </h3>
            <p className="text-sm text-slate-500">
              {isAdmin
                ? "Latest support requests in the system"
                : "Latest support requests created by you"}
            </p>
          </div>

          <Link to="/tickets" className="text-sm font-medium text-blue-600">
            View all
          </Link>
        </div>

        {recentTickets.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-slate-500">No tickets found.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentTickets.map((ticket) => (
              <Link
                key={ticket.id}
                to={`/tickets/${ticket.id}`}
                className="block px-6 py-5 hover:bg-slate-50 transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {ticket.title}
                    </h4>

                    <p className="text-sm text-slate-500 mt-1 line-clamp-1">
                      {ticket.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusClass(
                          ticket.status
                        )}`}
                      >
                        {ticket.status}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getPriorityClass(
                          ticket.priority
                        )}`}
                      >
                        {ticket.priority}
                      </span>

                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                        {ticket.category}
                      </span>
                    </div>
                  </div>

                  <div className="text-right text-sm text-slate-500 shrink-0">
                    <p>{ticket.user_name}</p>
                    <p>{new Date(ticket.created_at).toLocaleDateString()}</p>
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

export default Dashboard;