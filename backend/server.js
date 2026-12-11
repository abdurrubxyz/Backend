import express from "express";
import mongoose from "mongoose";

const app = express();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb://127.0.0.1:27017");
    console.log(`MongoDB connected ${conn.connection.host}`);
  } catch (error) {
    console.log("MongoDB error:", error.message);
  }
};

connectDB();

const PORT = 4000;

app.get("/health", (req, res) => {
  res.json({
    msg: "Hello Guys",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running... on ${PORT}`);
});
