import {getProducts, createProduct} from "../controllers/productController.js"
import express from "express"
import {protect} from "../middleware/middleware.js"

const router = express.Router()

router.get("/", protect, getProducts)
router.post("/", createProduct)

export default router