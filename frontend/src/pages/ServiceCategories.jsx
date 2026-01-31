import { useEffect, useState } from "react";
import { createService, getServices } from "../api/services.api";
import { useNavigate } from "react-router-dom";

export default function ServiceCategories() {
  const nav = useNavigate();
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    try {
      const resp = await getServices();
      setServices(resp.data || []);
    } catch {
      setMsg("❌ Failed to load services");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    try {
      await createService({ name, description });
      setName("");
      setDescription("");
      await load();
      setMsg("✅ Service created");
    } catch (err) {
      if (err?.response?.status === 401) {
        localStorage.removeItem("token");
        nav("/admin/login");
        return;
      }
      setMsg(err?.response?.data?.message || "Error");
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-white tracking-tight">
            Service Categories
          </h1>
          <p className="mt-1 text-white/70">
            Add and manage available service types.
          </p>
        </div>
        <button
          onClick={() => nav("/admin")}
          className="rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15"
        >
          Back to Dashboard
        </button>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
          <h2 className="text-lg font-semibold text-white">Add New Service</h2>

          <form onSubmit={onSubmit} className="mt-5 grid gap-4">
            <div>
              <label className="text-sm text-white/70">Name</label>
              <input
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Oil Change"
              />
            </div>

            <div>
              <label className="text-sm text-white/70">Description</label>
              <input
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Engine oil + filter replacement"
              />
            </div>

            <button className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700">
              Add Service
            </button>

            {msg && <div className="text-sm text-white/80">{msg}</div>}
          </form>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
          <h2 className="text-lg font-semibold text-white">
            Available Services
          </h2>
          <div className="mt-4 divide-y divide-white/10">
            {services.map((s) => (
              <div key={s._id} className="py-3">
                <div className="text-white font-medium">{s.name}</div>
                <div className="text-sm text-white/60">
                  {s.description || "No description"}
                </div>
              </div>
            ))}
            {services.length === 0 && (
              <div className="py-8 text-center text-white/60">
                No services yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
