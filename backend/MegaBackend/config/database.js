const mongoose = require("mongoose");
require("dotenv").config();

exports.connect = async () => {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing. Add it to the backend environment variables.");
  }

  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("Database connection established successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
    throw error;
  }
};
