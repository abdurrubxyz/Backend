import Products from "../model/Products.js";

// @description : Product
// @route GET : /api/auth/products

export const getProducts = async (req, res) => {
  try {
    const products = await Products.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @description : Product
// @route POST : /api/auth/products

export const createProduct = async (req, res) => {
  try {
    const { name, price, description, image, category, stock } = req.body;
    const product = new Products({
      name,
      price,
      description,
      image,
      category,
      stock,
    });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
