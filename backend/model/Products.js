import mongoose from "mongoose";

// Data Model
const productsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      default:0
    }
  },
  {
    timestamps: true,
  },
);

const Products = mongoose.model("Product", productsSchema);

export default Products;