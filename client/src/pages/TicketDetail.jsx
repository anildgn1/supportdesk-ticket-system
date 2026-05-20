import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [activities, setActivities] = useState([]);
  const [commentMessage, setCommentMessage] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [error, setError] = useState("");

  const getStatusClass = (ticketStatus) => {
    if (ticketStatus === "Open")
      return "bg-blue-50 text-blue-700 ring-blue-600/20";
    if (ticketStatus === "In Progress")
      return "bg-yellow-50 text-yellow-700 ring-yellow-600/20";
    if (ticketStatus === "Resolved")
      return "bg-green-50 text-green-700 ring-green-600/20";
    if (ticketStatus === "Closed")
      return "bg-slate-50 text-slate-700 ring-slate-600/20";
    return "bg-slate-50 text-slate-700 ring-slate-600/20";
  };

  const getPriorityClass = (ticketPriority) => {
    if (ticketPriority === "High")
      return "bg-red-50 text-red-700 ring-red-600/20";
    if (ticketPriority === "Medium")
      return "bg-orange-50 text-orange-700 ring-orange-600/20";
    if (ticketPriority === "Low")
      return "bg-green-50 text-green-700 ring-green-600/20";
    return "bg-slate-50 text-slate-700 ring-slate-600/20";
  };

  const fetchTicket = async () => {
    try {
      const response = await api.get(`/tickets/${id}`);

      setTicket(response.data.ticket);
      setComments(response.data.comments || []);
      setActivities(response.data.activities || []);
      setStatus(response.data.ticket.status);
      setPriority(response.data.ticket.priority);
    } catch (err) {
      setError("Ticket detail could not be loaded.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicket();
  }, [id]);

  const handleUpdateTicket = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    setError("");

    try {
      const response = await api.put(`/tickets/${id}`, {
        status,
        priority,
      });

      setTicket(response.data.ticket);
      fetchTicket();
    } catch (err) {
      setError(err.response?.data?.message || "Ticket could not be updated.");
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!commentMessage.trim()) return;

    setCommentLoading(true);
    setError("");

    try {
      await api.post(`/tickets/${id}/comments`, {
        message: commentMessage,
      });

      setCommentMessage("");
      fetchTicket();
    } catch (err) {
      setError(err.response?.data?.message || "Comment could not be added.");
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDeleteTicket = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmDelete) return;

    setDeleteLoading(true);
    setError("");

    try {
      await api.delete(`/tickets/${id}`);
      navigate("/tickets");
    } catch (err) {
      setError(err.response?.data?.message || "Ticket could not be deleted.");
    } finally {
      setDeleteLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="bg-white rounded-2xl border border-slate-200 p-8">
          <p className="text-slate-600">Loading ticket detail...</p>
        </div>
      </Layout>
    );
  }

  if (!ticket) {
    return (
      <Layout>
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <h2 className="text-xl font-bold text-slate-900">
            Ticket not found
          </h2>
          <p className="text-slate-500 mt-2">
            The ticket may have been deleted or you may not have access.
          </p>
          <Link
            to="/tickets"
            className="inline-flex mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
          >
            Back to tickets
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mb-8">
        <Link to="/tickets" className="text-sm font-semibold text-blue-600">
          ← Back to tickets
        </Link>

        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Ticket #{ticket.id}
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-1">
              {ticket.title}
            </h2>

            <p className="text-slate-500 mt-2">
              Created by{" "}
              <span className="font-medium text-slate-700">
                {ticket.user_name}
              </span>{" "}
              on {new Date(ticket.created_at).toLocaleDateString()}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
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
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-xl bg-red-50 text-red-700 px-4 py-3">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-100">
              <h3 className="text-lg font-semibold text-slate-900">
                Issue Description
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Details submitted by the requester
              </p>
            </div>

            <div className="p-8">
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {ticket.description}
              </p>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Conversation
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  {comments.length} comment{comments.length === 1 ? "" : "s"}
                </p>
              </div>
            </div>

            <div className="p-8">
              {comments.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6 text-center mb-6">
                  <h4 className="font-semibold text-slate-900">
                    No comments yet
                  </h4>
                  <p className="text-sm text-slate-500 mt-1">
                    Add the first update to start the conversation.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 mb-6">
                  {comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="rounded-2xl bg-slate-50 border border-slate-100 p-5"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
                            {comment.user_name?.charAt(0)?.toUpperCase() ||
                              "U"}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              {comment.user_name}
                            </p>
                            <p className="text-xs text-slate-400">
                              {comment.user_email}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-slate-400 shrink-0">
                          {new Date(comment.created_at).toLocaleString()}
                        </p>
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed">
                        {comment.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleAddComment} className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700">
                  Add a comment
                </label>

                <textarea
                  value={commentMessage}
                  onChange={(e) => setCommentMessage(e.target.value)}
                  rows="4"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Write an update or response..."
                />

                <button
                  type="submit"
                  disabled={commentLoading}
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition disabled:opacity-60"
                >
                  {commentLoading ? "Adding comment..." : "Add Comment"}
                </button>
              </form>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-100">
              <h3 className="text-lg font-semibold text-slate-900">
                Activity Timeline
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Lifecycle history of this ticket
              </p>
            </div>

            <div className="p-8">
              {activities.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6 text-center">
                  <h4 className="font-semibold text-slate-900">
                    No activity recorded
                  </h4>
                  <p className="text-sm text-slate-500 mt-1">
                    Updates and comments will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="h-9 w-9 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-sm font-bold ring-1 ring-blue-100">
                          {activity.action?.charAt(0) || "A"}
                        </div>
                        <div className="w-px flex-1 bg-slate-200 mt-2" />
                      </div>

                      <div className="pb-5 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <h4 className="text-sm font-semibold text-slate-900">
                            {activity.action}
                          </h4>
                          <span className="text-xs text-slate-400">
                            {new Date(activity.created_at).toLocaleString()}
                          </span>
                        </div>

                        {activity.details && (
                          <p className="text-sm text-slate-600 mt-1">
                            {activity.details}
                          </p>
                        )}

                        <p className="text-xs text-slate-400 mt-2">
                          by {activity.user_name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          {isAdmin && (
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Update Ticket
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Change workflow status or priority.
              </p>

              <form onSubmit={handleUpdateTicket} className="space-y-5 mt-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={updateLoading}
                  className="w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700 transition disabled:opacity-60"
                >
                  {updateLoading ? "Updating..." : "Update Ticket"}
                </button>
              </form>
            </section>
          )}

          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Ticket Metadata
            </h3>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500">Requester</span>
                <span className="font-medium text-slate-800">
                  {ticket.user_name}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500">Email</span>
                <span className="font-medium text-slate-800">
                  {ticket.user_email}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500">Created</span>
                <span className="font-medium text-slate-800">
                  {new Date(ticket.created_at).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Last Updated</span>
                <span className="font-medium text-slate-800">
                  {new Date(ticket.updated_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </section>

          {!isAdmin && (
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                User Access
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                You can view this ticket and add comments. Status and priority
                updates are handled by support administrators.
              </p>
            </section>
          )}

          {isAdmin && (
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Ticket Actions
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Delete this ticket if it is no longer needed.
              </p>

              <button
                type="button"
                onClick={handleDeleteTicket}
                disabled={deleteLoading}
                className="mt-5 w-full rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 transition disabled:opacity-60"
              >
                {deleteLoading ? "Deleting..." : "Delete Ticket"}
              </button>
            </section>
          )}
        </aside>
      </div>
    </Layout>
  );
};

export default TicketDetail;