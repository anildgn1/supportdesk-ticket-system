import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "anil@test.com",
    password: "123456",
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
      await login(formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-slate-900 to-slate-950 text-white p-12 flex-col justify-between">
        <div>
          <h1 className="text-3xl font-bold">SupportDesk</h1>
          <p className="text-blue-100 mt-2">
            Full-stack help desk ticket management platform
          </p>
        </div>

        <div>
          <h2 className="text-5xl font-bold leading-tight max-w-xl">
            Manage support requests with clarity.
          </h2>
          <p className="text-slate-300 mt-6 max-w-lg text-lg">
            Track tickets, update statuses, manage priorities, and keep support
            conversations organized from one clean dashboard.
          </p>

          <div className="grid grid-cols-3 gap-4 mt-10 max-w-xl">
            <div className="rounded-2xl bg-white/10 backdrop-blur p-4">
              <p className="text-2xl font-bold">JWT</p>
              <p className="text-sm text-slate-300 mt-1">Authentication</p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur p-4">
              <p className="text-2xl font-bold">SQL</p>
              <p className="text-sm text-slate-300 mt-1">PostgreSQL</p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur p-4">
              <p className="text-2xl font-bold">API</p>
              <p className="text-sm text-slate-300 mt-1">REST Backend</p>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-400">
          Built with React, Node.js, Express and PostgreSQL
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
                Welcome back
              </p>
              <h2 className="text-3xl font-bold text-slate-900 mt-2">
                Sign in to your account
              </h2>
              <p className="text-slate-500 mt-2">
                Continue managing support tickets.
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
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="example@email.com"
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
                  placeholder="********"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 text-white py-3 font-semibold hover:bg-blue-700 transition disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase">
                Demo credentials
              </p>
              <p className="text-sm text-slate-700 mt-1">
                anil@test.com / 123456
              </p>
            </div>

            <p className="text-center text-sm text-slate-500 mt-6">
              Don't have an account?{" "}
              <Link to="/register" className="text-blue-600 font-semibold">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;