import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      "mongodb+srv://abdurrub2006:abdurrubMongoDB@cluster0.gnri7ii.mongodb.net/ecom",
    );
    console.log(`MongoDB connected ${conn.connection.host}`);
  } catch (error) {
    console.log("MongoDB error:", error.message);
  }
};

export default connectDB;