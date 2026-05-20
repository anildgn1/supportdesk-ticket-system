import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(
        formData.name,
        formData.email,
        formData.password,
        formData.role
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-700 text-white p-12 flex-col justify-between">
        <div>
          <h1 className="text-3xl font-bold">SupportDesk</h1>
          <p className="text-blue-100 mt-2">
            Create an account and start tracking support requests
          </p>
        </div>

        <div>
          <h2 className="text-5xl font-bold leading-tight max-w-xl">
            Build a cleaner support workflow.
          </h2>
          <p className="text-slate-300 mt-6 max-w-lg text-lg">
            Register as a user or admin, create support tickets, update
            priorities, and collaborate through ticket comments.
          </p>

          <div className="mt-10 space-y-4 max-w-lg">
            <div className="rounded-2xl bg-white/10 backdrop-blur p-5">
              <p className="font-semibold">Role-based access</p>
              <p className="text-sm text-slate-300 mt-1">
                Admins can view all tickets, users manage their own requests.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur p-5">
              <p className="font-semibold">Relational database design</p>
              <p className="text-sm text-slate-300 mt-1">
                Users, tickets and comments are connected with PostgreSQL.
              </p>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-400">
          React frontend + Express API + PostgreSQL database
        </p>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-10 text-center">
            <h1 className="text-3xl font-bold text-white">SupportDesk</h1>
            <p className="text-slate-400 mt-2">
              Help Desk Management System
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                Get started
              </p>
              <h2 className="text-3xl font-bold text-slate-900 mt-2">
                Create your account
              </h2>
              <p className="text-slate-500 mt-2">
                Set up your role and start using the platform.
              </p>
            </div>

            {error && (
              <div className="mb-4 rounded-lg bg-red-50 text-red-700 px-4 py-3 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Full name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="At least 6 characters"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Role
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 text-white py-3 font-semibold hover:bg-blue-700 transition disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="text-center text-sm text-slate-500 mt-6">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 font-semibold">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;