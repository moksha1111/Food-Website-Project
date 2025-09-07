import express from 'express'
import { addToCart, deleteAllFromCart, getCartProducts, updateQuantity } from '../controllers/cart.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get("/", protectRoute, getCartProducts)
router.post("/", protectRoute, addToCart)
router.delete("/:id", protectRoute, deleteAllFromCart)
router.patch("/:id", protectRoute, updateQuantity)

export default router