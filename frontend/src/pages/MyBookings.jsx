import { useEffect, useState } from "react";
import http from "../api/http";
import { useNavigate } from "react-router-dom";

function Badge({ status }) {
  const map = {
    Pending: "bg-amber-500/15 text-amber-200 border-amber-500/30",
    Approved: "bg-blue-500/15 text-blue-200 border-blue-500/30",
    Completed: "bg-emerald-500/15 text-emerald-200 border-emerald-500/30",
    Rejected: "bg-red-500/15 text-red-200 border-red-500/30",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs ${
        map[status] || "bg-white/10 text-white border-white/10"
      }`}
    >
      {status}
    </span>
  );
}

export default function MyBookings() {
  const nav = useNavigate();
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await http.get("/bookings/my");
        setItems(data.data || []);
      } catch {
        localStorage.removeItem("customerToken");
        nav("/customer/login");
      }
    })();
  }, [nav]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 text-white">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">My Bookings</h1>
          <p className="mt-2 text-white/70">
            Your booking history with vehicle images.
          </p>
        </div>
        <button
          onClick={() => nav("/customer/dashboard")}
          className="rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/15"
        >
          Back
        </button>
      </div>

      {msg && <div className="mt-4 text-red-200">{msg}</div>}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((b) => (
          <div
            key={b._id}
            className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden"
          >
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src="/vehicles/service.jpg"
                alt="Toyota Aqua"
                className="h-full w-full"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="text-lg font-semibold">
                  {b.vehicleId?.name || "Vehicle"}
                </div>
                <Badge status={b.status} />
              </div>

              <div className="mt-2 text-sm text-white/70">
                Service:{" "}
                <span className="text-white">{b.serviceType?.name || "-"}</span>
              </div>
              <div className="mt-1 text-sm text-white/70">
                Plate: <span className="text-white">{b.vehicleNumber}</span>
              </div>
              <div className="mt-1 text-sm text-white/70">
                Date/Time:{" "}
                <span className="text-white">
                  {b.date} • {b.time}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="mt-10 text-white/60">No bookings yet.</div>
      )}
    </div>
  );
}
