import { useEffect, useMemo, useState } from "react";
import {
  deleteBooking,
  getBookings,
  updateBookingStatus,
} from "../api/bookings.api";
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

export default function AdminDashboard() {
  const nav = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    setMsg("");
    try {
      const resp = await getBookings({
        status: status || undefined,
        date: date || undefined,
      });

      // ✅ SAFE handling
      if (resp && Array.isArray(resp.data)) {
        setBookings(resp.data);
      } else {
        setBookings([]);
      }
    } catch (err) {
      if (err?.response?.status === 401 || err?.response?.status === 403) {
        localStorage.removeItem("token");
        nav("/login");
        return;
      }

      setMsg(err?.response?.data?.message || "❌ Failed to load bookings");
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = useMemo(() => {
    return {
      total: bookings.length,
      pending: bookings.filter((b) => b.status === "Pending").length,
      approved: bookings.filter((b) => b.status === "Approved").length,
      completed: bookings.filter((b) => b.status === "Completed").length,
      rejected: bookings.filter((b) => b.status === "Rejected").length,
    };
  }, [bookings]);

  async function changeStatus(id, newStatus) {
    try {
      await updateBookingStatus(id, newStatus);
      await load();
      setMsg(`✅ Updated to ${newStatus}`);
    } catch (err) {
      setMsg(`❌ ${err?.response?.data?.message || "Error"}`);
    }
  }

  async function remove(id) {
    if (!confirm("Delete this booking?")) return;
    try {
      await deleteBooking(id);
      await load();
      setMsg("✅ Booking deleted");
    } catch (err) {
      setMsg(`❌ ${err?.response?.data?.message || "Error"}`);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold text-white">Admin Dashboard</h1>

      {/* Stats */}
      <div className="mt-6 grid gap-4 md:grid-cols-5">
        <Stat title="Total" value={stats.total} />
        <Stat title="Pending" value={stats.pending} />
        <Stat title="Approved" value={stats.approved} />
        <Stat title="Completed" value={stats.completed} />
        <Stat title="Rejected" value={stats.rejected} />
      </div>

      {/* Filters */}
      <div className="mt-6 flex gap-3">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl bg-white/10 p-3 text-white"
        >
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Completed">Completed</option>
          <option value="Rejected">Rejected</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-xl bg-white/10 p-3 text-white"
        />

        <button
          onClick={load}
          className="rounded-xl bg-blue-600 px-4 py-3 text-white"
        >
          Apply
        </button>
      </div>

      {/* Table */}
      <div className="mt-6 rounded-xl bg-white/5 p-4">
        {bookings.length === 0 ? (
          <div className="text-white/60 text-center py-6">
            No bookings found
          </div>
        ) : (
          <table className="w-full text-sm text-white">
            <thead>
              <tr className="text-white/60">
                <th>Customer</th>
                <th>Phone</th>
                <th>Vehicle</th>
                <th>Service</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>{b.customerName}</td>
                  <td>{b.phone}</td>
                  <td>{b.vehicleNumber}</td>
                  <td>{b.serviceType?.name}</td>
                  <td>{b.date}</td>
                  <td>{b.time}</td>
                  <td>
                    <Badge status={b.status} />
                  </td>
                  <td>
                    <button onClick={() => changeStatus(b._id, "Approved")}>
                      Approve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {msg && <div className="mt-4 text-white">{msg}</div>}
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="rounded-xl bg-white/10 p-4 text-white">
      <div className="text-sm opacity-60">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
