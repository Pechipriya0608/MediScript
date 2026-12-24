
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
await mongoose.connect(process.env.MONGODB_URI, {
  dbName: "mediscript_db"
});        console.log("Connected database:", mongoose.connection.name);

        console.log("MongoDB Atlas connected successfully!");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
