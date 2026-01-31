import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { customerLogin } from "../api/customerAuth.api";

export default function CustomerLogin() {
  const navigate = useNavigate();

  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await customerLogin({
        usernameOrEmail,
        password,
      });

      // ✅ Save customer token
      localStorage.setItem("customerToken", response.data.token);

      setSuccess("Login successful. Redirecting to dashboard...");

      // ✅ Redirect to customer dashboard
      setTimeout(() => {
        navigate("/customer/dashboard");
      }, 800);
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
        <h1 className="text-2xl font-semibold text-white">Customer Login</h1>
        <p className="mt-1 text-sm text-white/70">
          Login to manage your bookings.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            value={usernameOrEmail}
            onChange={(e) => setUsernameOrEmail(e.target.value)}
            placeholder="Username or Email"
            required
            className="input"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className="input"
          />

          <button
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
              {success}
            </div>
          )}
        </form>

        <p className="mt-6 text-center text-sm text-white/70">
          Don’t have an account?{" "}
          <Link to="/customer/register" className="text-blue-400 underline">
            Register
          </Link>
        </p>
      </div>

      {/* Tailwind helper styles */}
      <style>{`
        .input {
          width: 100%;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.06);
          padding: 12px;
          color: white;
          outline: none;
        }
        .input:focus {
          border-color: rgba(59,130,246,0.8);
          box-shadow: 0 0 0 4px rgba(59,130,246,0.2);
        }
      `}</style>
    </div>
  );
}
