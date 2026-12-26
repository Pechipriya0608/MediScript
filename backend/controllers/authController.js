const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.register = async (req, res) => {
  const { full_name, email, password } = req.body || {};

  if (
    typeof full_name !== "string" || !full_name.trim() ||
    typeof email !== "string" || !email.trim() ||
    typeof password !== "string" || password.length < 8
  ) {
    return res.status(400).json({
      message: "Enter a name, email and password of at least 8 characters."
    });
  }

  try {
    const password_hash = await bcrypt.hash(password, 12);

    const user = await User.create({
      full_name: full_name.trim(),
      email: email.trim().toLowerCase(),
      password_hash,
      role: "patient"
    });

    return res.status(201).json({
      message: "Patient registered.",
      id: user._id
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already registered." });
    }
    return res.status(400).json({ message: "Check the registration details." });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};

  if (
    typeof email !== "string" || !email.trim() ||
    typeof password !== "string" || !password
  ) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ message: "Login is not configured." });
  }

  try {
    const user = await User.findOne({
      email: email.trim().toLowerCase()
    }).select("+password_hash");

    if (
      !user || user.account_status !== "active" ||
      !(await bcrypt.compare(password, user.password_hash))
    ) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = jwt.sign(
      { sub: user._id.toString(), role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

return res.json({
  message: "Login successful.",
  token,
  role: user.role
});  } catch (error) {
    return res.status(500).json({ message: "Unable to log in." });
  }
};