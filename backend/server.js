import express from "express";
import connectDB from "./config/db.js"
import router from "./routes/authRoutes.js"
import dotenv from 'dotenv';

dotenv.config()

connectDB();

const app = express();

const PORT = process.env.PORT;

// Middleware
app.use(express.json());

// GET
app.get("/health", (req, res) => {
  res.json({
    msg: "Hello Guys",
  });
});

// POST
app.use("/api/auth", router) 


app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
