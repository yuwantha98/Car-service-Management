const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function signToken(user) {
  return jwt.sign(
    { userId: user._id.toString(), role: user.role, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// POST /api/customers/register
async function register(req, res) {
  const { fullName, email, username, password } = req.body;

  if (!fullName || !email || !username || !password) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }

  const existingEmail = await User.findOne({ email: email.toLowerCase() });
  if (existingEmail)
    return res
      .status(409)
      .json({ success: false, message: "Email already exists" });

  const existingUsername = await User.findOne({ username });
  if (existingUsername)
    return res
      .status(409)
      .json({ success: false, message: "Username already exists" });

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({
    fullName: fullName.trim(),
    email: email.toLowerCase().trim(),
    username: username.trim(),
    passwordHash,
    role: "CUSTOMER",
  });

  const token = signToken(user);

  return res.status(201).json({
    success: true,
    message: "Registration successful",
    data: {
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        username: user.username,
        role: user.role,
      },
    },
  });
}

// POST /api/customers/login
async function login(req, res) {
  const { usernameOrEmail, password } = req.body;

  if (!usernameOrEmail || !password) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }

  const user = await User.findOne({
    role: "CUSTOMER",
    $or: [
      { username: usernameOrEmail },
      { email: usernameOrEmail.toLowerCase() },
    ],
  });

  if (!user)
    return res
      .status(401)
      .json({ success: false, message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok)
    return res
      .status(401)
      .json({ success: false, message: "Invalid credentials" });

  const token = signToken(user);

  return res.json({
    success: true,
    message: "Login success",
    data: {
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        username: user.username,
        role: user.role,
      },
    },
  });
}

module.exports = { register, login };
