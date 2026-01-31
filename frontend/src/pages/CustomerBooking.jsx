import { useEffect, useState } from "react";
import { createBooking } from "../api/bookings.api";
import { getServices } from "../api/services.api";
import { useLocation, useNavigate } from "react-router-dom";

export default function CustomerBooking() {
  const navigate = useNavigate();
  const location = useLocation();

  // Vehicle selected from VehicleSelect page
  const selectedVehicle = location.state?.selectedVehicle || "";

  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    vehicleNumber: "",
    serviceType: "",
    date: "",
    time: "",
  });

  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  // Load services
  useEffect(() => {
    async function loadServices() {
      try {
        const resp = await getServices();
        setServices(resp.data || []);
      } catch {
        setServices([]);
      }
    }
    loadServices();
  }, []);

  function onChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    setIsError(false);
    setLoading(true);

    try {
      const resp = await createBooking(form);
      setMsg(`Booking submitted ✅ Status: ${resp.data.status}`);

      // reset form
      setForm({
        customerName: "",
        phone: "",
        vehicleNumber: "",
        serviceType: "",
        date: "",
        time: "",
      });
    } catch (err) {
      setIsError(true);
      setMsg(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 text-white">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Booking Form
          </h1>
          <p className="mt-2 text-white/70">
            Fill details and submit your booking.
          </p>
        </div>

        <button
          onClick={() => navigate("/customer/vehicles")}
          className="rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/15"
        >
          Back
        </button>
      </div>

      {/* Selected vehicle display */}
      {selectedVehicle && (
        <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
          Selected Vehicle:{" "}
          <span className="font-semibold">{selectedVehicle}</span>
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
        <form onSubmit={onSubmit} className="grid gap-4">
          <Field label="Customer Name">
            <input
              name="customerName"
              value={form.customerName}
              onChange={onChange}
              required
              className="input"
            />
          </Field>

          <Field label="Phone">
            <input
              name="phone"
              value={form.phone}
              onChange={onChange}
              required
              className="input"
            />
          </Field>

          {/* ✅ ONLY ONE vehicle number field */}
          <Field label="Vehicle Number">
            <input
              name="vehicleNumber"
              value={form.vehicleNumber}
              onChange={onChange}
              required
              placeholder="e.g. WP CAB-1234"
              className="input"
            />
          </Field>

          {/* Service type */}
          <Field label="Service Type">
            <select
              name="serviceType"
              value={form.serviceType}
              onChange={onChange}
              required
              className="input"
            >
              <option value="">Select a service</option>
              {services.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>

            {services.length === 0 && (
              <p className="mt-2 text-sm text-amber-300">
                No services available. Admin must add services first.
              </p>
            )}
          </Field>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Date">
              <input
                name="date"
                type="date"
                value={form.date}
                onChange={onChange}
                required
                className="input"
              />
            </Field>

            <Field label="Time">
              <input
                name="time"
                type="time"
                value={form.time}
                onChange={onChange}
                required
                className="input"
              />
            </Field>
          </div>

          <button
            disabled={loading}
            className="mt-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Booking"}
          </button>

          {msg && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm ${
                isError
                  ? "border-red-500/30 bg-red-500/10 text-red-200"
                  : "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
              }`}
            >
              {msg}
            </div>
          )}
        </form>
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
        .input option {
          color: #111827;
          background-color: #ffffff;
        }
        .input:focus {
          border-color: rgba(59,130,246,0.9);
          box-shadow: 0 0 0 4px rgba(59,130,246,0.2);
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-sm text-white/70">{label}</label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
