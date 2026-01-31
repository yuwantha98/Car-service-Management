import { useNavigate } from "react-router-dom";

export default function CustomerDashboard() {
  const nav = useNavigate();

  function logout() {
    localStorage.removeItem("customerToken");
    nav("/login");
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 text-white">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Customer Dashboard
          </h1>
          <p className="mt-1 text-white/70">Welcome! Choose an option below.</p>
        </div>

        <button
          onClick={logout}
          className="rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15"
        >
          Logout
        </button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card
          title="Create Booking"
          desc="Select a vehicle and submit your request."
          button="Go"
          onClick={() => nav("/customer/vehicles")}
        />

        <Card
          title="My Bookings"
          desc="See your booking statuses."
          button="Open"
          onClick={() => nav("/customer/my-bookings")}
        />
      </div>
    </div>
  );
}

function Card({ title, desc, button, onClick }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
      <div className="text-lg font-semibold">{title}</div>
      <div className="mt-1 text-sm text-white/70">{desc}</div>
      <button
        onClick={onClick}
        className="mt-4 rounded-xl bg-blue-600 px-4 py-3 font-semibold hover:bg-blue-700"
      >
        {button}
      </button>
    </div>
  );
}
