import { useNavigate } from "react-router-dom";

import aquaImg from "../assets/vehicles/aqua.jpg";
import axioImg from "../assets/vehicles/axio.jpg";
import vitzImg from "../assets/vehicles/vitz.jpg";
import priusImg from "../assets/vehicles/prius.jpg";

export default function VehicleSelect() {
  const navigate = useNavigate();

  const vehicles = [
    { id: "aqua", name: "Toyota Aqua", image: aquaImg },
    { id: "axio", name: "Toyota Axio", image: axioImg },
    { id: "vitz", name: "Toyota Vitz", image: vitzImg },
    { id: "prius", name: "Toyota Prius", image: priusImg },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 text-white">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Select Your Vehicle
          </h1>
          <p className="mt-2 text-white/70">
            Choose your vehicle to continue booking.
          </p>
        </div>

        <button
          onClick={() => navigate("/customer/dashboard")}
          className="rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/15"
        >
          Back
        </button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {vehicles.map((v) => (
          <div
            key={v.id}
            className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden shadow-lg"
          >
            <img
              src={v.image}
              alt={v.name}
              className="h-44 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold">{v.name}</h3>

              <button
                onClick={() =>
                  navigate("/customer/booking", {
                    state: { selectedVehicle: v.name },
                  })
                }
                className="mt-4 w-full rounded-xl bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Book this
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
