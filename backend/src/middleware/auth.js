const jwt = require("jsonwebtoken");

function requireAdmin(req, res, next) {
  try {
    const auth = req.headers.authorization || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

    if (!token)
      return res.status(401).json({ success: false, message: "Missing token" });

    const payload = jwt.verify(token, process.env.JWT_SECRET);

    if (payload.role !== "ADMIN") {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    req.user = payload;
    next();
  } catch {
    return res
      .status(401)
      .json({ success: false, message: "Invalid/expired token" });
  }
}

module.exports = { requireAdmin };
