import express from "express";
import { loginController, logoutController, registerController, renderHome, renderLogin, renderRegister } from "../controller/auth.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { loginSchema, registerSchema } from "../validator/auth.validator.js";
const router = express.Router();

router.get("/home", renderHome)

router.get("/register", renderRegister);

router.post("/register",validate(registerSchema) ,registerController);

router.get("/login", renderLogin);

router.post("/login", validate(loginSchema), loginController);

router.post('/logout', logoutController)


export default router;