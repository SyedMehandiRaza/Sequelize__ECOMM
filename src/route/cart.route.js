import express from "express";
import { addToCart, getCartPage, removeFromCart, updateCartQuantity } from "../controller/cart.controller.js";
import { createCheckoutSession } from "../controller/checkout.controller.js";


const router = express.Router();

router.get("/", getCartPage);

router.post("/add", addToCart);

router.get("/remove/:id", removeFromCart);

router.post("/update", updateCartQuantity);

router.post("/checkout", createCheckoutSession);

export default router;
