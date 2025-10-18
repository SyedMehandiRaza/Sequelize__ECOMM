import express from "express";
import { handleSuccessfulPayment } from "../controller/order.controller.js";

const router = express.Router();

router.get("/success", handleSuccessfulPayment);

export default router;
