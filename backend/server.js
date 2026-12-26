
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const patientRoutes = require("./routes/patientRoutes");

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));

// Home API
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to MediScript Backend!",
        status: "success"
    });
});

// Health Check API
app.get("/api/health", (req, res) => {
    res.json({
        project: "MediScript",
        status: "healthy",
        backend: "Node.js + Express.js"
    });
});

// Start server after database connection
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;
app.use("/api/patient", patientRoutes);
    app.listen(PORT, () => {
        console.log(`MediScript server running on port ${PORT}`);
    });
};

startServer();
