const express = require("express");
const authenticate = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/dashboard", authenticate, (req, res) => {
  if (req.user.role !== "patient") {
    return res.status(403).json({ message: "Access denied." });
  }

  return res.json({ message: "Patient dashboard access granted." });
});

module.exports = router;