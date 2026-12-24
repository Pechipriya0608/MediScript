const bcrypt = require("bcryptjs");
const User = require("../models/User");

exports.register = async (req, res) => {
  const { full_name, email, password } = req.body;

  if (!full_name || !email || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  if (typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ message: "Use at least 8 characters." });
  }

  try {
    const password_hash = await bcrypt.hash(password, 12);
    const user = await User.create({
      full_name,
      email,
      password_hash,
      role: "patient"
    });

    return res.status(201).json({ message: "Patient registered.", id: user._id });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already registered." });
    }
    return res.status(400).json({ message: "Check the registration details." });
  }
};