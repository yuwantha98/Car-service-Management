import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../api/auth.api";
import { customerLogin } from "../api/customerAuth.api";

export default function LoginPage() {
  const navigate = useNavigate();

  // ADMIN or CUSTOMER
  const [mode, setMode] = useState("CUSTOMER");

  // customer uses usernameOrEmail, admin uses username
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      // ✅ clear tokens before login (avoid conflicts)
      localStorage.removeItem("token");
      localStorage.removeItem("customerToken");

      if (mode === "ADMIN") {
        // ✅ Admin login
        const resp = await loginApi(usernameOrEmail, password);
        // backend returns { data: { token, username, role } }
        localStorage.setItem("token", resp.data.token);
        navigate("/admin");
        return;
      }

      // ✅ Customer login
      const resp = await customerLogin({
        usernameOrEmail,
        password,
      });

      localStorage.setItem("customerToken", resp.data.token);
      navigate("/customer/dashboard");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
        <h1 className="text-2xl font-semibold text-white">Login</h1>
        <p className="mt-1 text-sm text-white/70">
          Login as Customer or Admin using one page.
        </p>

        {/* ✅ Mode Switch */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setMode("CUSTOMER")}
            className={`rounded-xl py-2 text-sm font-semibold ${
              mode === "CUSTOMER"
                ? "bg-blue-600 text-white"
                : "bg-white/10 text-white hover:bg-white/15"
            }`}
          >
            Customer
          </button>

          <button
            type="button"
            onClick={() => setMode("ADMIN")}
            className={`rounded-xl py-2 text-sm font-semibold ${
              mode === "ADMIN"
                ? "bg-blue-600 text-white"
                : "bg-white/10 text-white hover:bg-white/15"
            }`}
          >
            Admin
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            value={usernameOrEmail}
            onChange={(e) => setUsernameOrEmail(e.target.value)}
            placeholder={
              mode === "ADMIN"
                ? "Admin Username (ex: admin)"
                : "Username or Email"
            }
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
            {loading ? "Logging in..." : `Login as ${mode}`}
          </button>

          {msg && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {msg}
            </div>
          )}
        </form>

        {/* ✅ Customer register link only */}
        {mode === "CUSTOMER" && (
          <p className="mt-6 text-center text-sm text-white/70">
            Don’t have an account?{" "}
            <a href="/customer/register" className="text-blue-400 underline">
              Register
            </a>
          </p>
        )}
      </div>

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
