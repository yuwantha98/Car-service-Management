const dotenv = require("dotenv");
const { connectDB } = require("./config/db");
const Vehicle = require("./models/Vehicle");

dotenv.config();

async function seedVehicles() {
  await connectDB();

  const data = [
    {
      name: "Car",
      imageUrl:
        "https://images.unsplash.com/photo-1549924231-f129b911e442?q=80&w=1200&auto=format&fit=crop",
      description: "Standard cars and sedans",
    },
    {
      name: "SUV",
      imageUrl:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop",
      description: "SUV / 4x4 vehicles",
    },
    {
      name: "Van",
      imageUrl:
        "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1200&auto=format&fit=crop",
      description: "Vans and people carriers",
    },
    {
      name: "Motorbike",
      imageUrl:
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1200&auto=format&fit=crop",
      description: "Bikes and scooters",
    },
  ];

  for (const v of data) {
    await Vehicle.updateOne({ name: v.name }, { $set: v }, { upsert: true });
  }

  console.log("✅ Vehicles seeded successfully");
  process.exit(0);
}

seedVehicles().catch((e) => {
  console.error("❌ seedVehicles failed:", e);
  process.exit(1);
});
