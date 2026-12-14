import {registerUser, userLogin, getUserProfile} from "../controllers/authController.js"
import express from "express"

const router = express.Router()

// Endpoints
router.post("/register", registerUser)
router.post("/login", userLogin)
router.get("/profile", getUserProfile)

export default router;