const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const { connectDB } = require("./config/db");
const User = require("./models/User");

dotenv.config();

async function seed() {
  await connectDB();

  const username = process.env.ADMIN_USERNAME || "admin";
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const exists = await User.findOne({ username });
  if (exists) {
    console.log("✅ Admin already exists:", username);
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({ username, passwordHash, role: "ADMIN" });

  console.log("✅ Admin created:");
  console.log("   username:", username);
  console.log("   password:", password);
  process.exit(0);
}

seed().catch((e) => {
  console.error("❌ Seed failed:", e);
  process.exit(1);
});
