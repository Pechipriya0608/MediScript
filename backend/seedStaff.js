require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function seedStaff() {
  try {
    const password = process.env.STAFF_TEST_PASSWORD;
    if (!password || password.length < 8) {
      throw new Error("Set STAFF_TEST_PASSWORD to at least 8 characters.");
    }

    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "mediscript_db",
    });

    const password_hash = await bcrypt.hash(password, 12);
    const staff = [
      {
        full_name: "Test Doctor",
        email: "doctor@example.com",
        role: "doctor",
      },
      {
        full_name: "Test Receptionist",
        email: "receptionist@example.com",
        role: "receptionist",
      },
    ];

    for (const account of staff) {
      const result = await User.updateOne(
        { email: account.email },
        { $setOnInsert: { ...account, password_hash } },
        { upsert: true }
      );
      console.log(account.email, result.upsertedCount ? "Created" : "Already exists");
    }
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedStaff();