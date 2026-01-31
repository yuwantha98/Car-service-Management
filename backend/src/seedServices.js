const dotenv = require("dotenv");
const { connectDB } = require("./config/db");
const ServiceCategory = require("./models/ServiceCategory");

dotenv.config();

async function seedServices() {
  await connectDB();

  const services = [
    { name: "Full Service", description: "Complete vehicle service" },
    { name: "Oil Change", description: "Engine oil replacement" },
    { name: "Hybrid Check", description: "Hybrid battery & system check" },
    { name: "Interior Cleaning", description: "Interior wash & vacuum" },
    { name: "Exterior Wash", description: "Body wash & polish" },
  ];

  for (const s of services) {
    const exists = await ServiceCategory.findOne({ name: s.name });
    if (!exists) {
      await ServiceCategory.create(s);
      console.log("Added:", s.name);
    }
  }

  console.log("✅ Services seeded");
  process.exit(0);
}

seedServices();
