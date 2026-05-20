import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Layout from "../components/Layout";

const CreateTicket = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    category: "General",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const priorities = [
    {
      value: "Low",
      title: "Low",
      description: "Minor issue, no urgent impact",
      className: "border-green-200 bg-green-50 text-green-700",
    },
    {
      value: "Medium",
      title: "Medium",
      description: "Normal support request",
      className: "border-orange-200 bg-orange-50 text-orange-700",
    },
    {
      value: "High",
      title: "High",
      description: "Urgent or business-critical issue",
      className: "border-red-200 bg-red-50 text-red-700",
    },
  ];

  const categories = ["General", "Account", "Hardware", "Software", "Network"];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePrioritySelect = (priority) => {
    setFormData({
      ...formData,
      priority,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/tickets", formData);
      navigate(`/tickets/${response.data.ticket.id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Ticket could not be created.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="mb-8">
        <Link to="/tickets" className="text-sm font-semibold text-blue-600">
          ← Back to tickets
        </Link>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            New Support Request
          </p>
          <h2 className="text-3xl font-bold text-slate-900 mt-1">
            Create Ticket
          </h2>
          <p className="text-slate-500 mt-1">
            Describe the issue and assign the correct priority.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          {error && (
            <div className="mb-6 rounded-xl bg-red-50 text-red-700 px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Ticket Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Example: Cannot access company email"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="7"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Explain the issue, what you tried, and when it started..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Priority
              </label>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {priorities.map((priority) => {
                  const isSelected = formData.priority === priority.value;

                  return (
                    <button
                      key={priority.value}
                      type="button"
                      onClick={() => handlePrioritySelect(priority.value)}
                      className={`text-left rounded-2xl border p-4 transition ${
                        isSelected
                          ? `${priority.className} ring-2 ring-offset-2 ring-blue-500`
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <p className="font-semibold">{priority.title}</p>
                      <p className="text-xs mt-1 opacity-80">
                        {priority.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition disabled:opacity-60"
              >
                {loading ? "Creating ticket..." : "Create Ticket"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/tickets")}
                className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Ticket Guidelines
            </h3>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Be specific
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Include the affected service, error message, and when the issue
                  started.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Choose the right priority
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Use High only for urgent issues that block important work.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Add useful context
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Mention what you already tried so support can respond faster.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Submission Flow
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              After submission, the ticket will be saved and you will be
              redirected to the ticket detail page.
            </p>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500">Status</span>
                <span className="font-medium text-slate-800">
                  Open by default
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500">Access</span>
                <span className="font-medium text-slate-800">
                  Authenticated users
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Storage</span>
                <span className="font-medium text-slate-800">
                  Database record
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CreateTicket;