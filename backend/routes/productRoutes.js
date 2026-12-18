import {getProducts, createProduct} from "../controllers/productController.js"
import express from "express"
import {protect, admin} from "../middleware/middleware.js"

const router = express.Router()

router.get("/", getProducts)
router.post("/", protect, admin, createProduct)

export default router