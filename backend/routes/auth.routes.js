import express from 'express'
import { login, logout, signup, refreshToken, deleteUser, getAllUsers, getUser, getProfile } from '../controllers/auth.controller.js'
import { adminRoute, protectRoute } from '../middleware/auth.middleware.js'

const router = express.Router()

router.post("/signup", signup)
router.post("/login", login)
router.post("/logout", logout)
router.post("/refresh-token", refreshToken)
router.get("/all-users", protectRoute, adminRoute, getAllUsers)
router.get("/profile", protectRoute, getProfile)
router.delete("/:id", protectRoute, adminRoute, deleteUser)
router.get("/:id", protectRoute, adminRoute, getUser)

export default router