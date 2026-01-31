import { useState } from "react";
import { loginApi } from "../api/auth.api";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const nav = useNavigate();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    try {
      const resp = await loginApi(username, password);
      localStorage.setItem("token", resp.data.token);
      nav("/admin");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
        <h1 className="text-2xl font-semibold text-white">Admin Login</h1>
        <p className="mt-1 text-sm text-white/70">
          Login to manage bookings and services.
        </p>

        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          <div>
            <label className="text-sm text-white/70">Username</label>
            <input
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none focus:ring-4 focus:ring-blue-500/20"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
            />
          </div>

          <div>
            <label className="text-sm text-white/70">Password</label>
            <input
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none focus:ring-4 focus:ring-blue-500/20"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="admin123"
              type="password"
            />
          </div>

          <button
            disabled={loading}
            className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {msg && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {msg}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
