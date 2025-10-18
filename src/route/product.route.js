import express from "express";  
import { createProductController,  renderCreateProduct } from "../controller/product.controller.js";
import upload from "../middleware/multer.js";
import { addProductSchema } from "../validator/product.validator.js";
import {validate} from '../middleware/validate.middleware.js'

const router = express.Router();

router.get('/createProduct',renderCreateProduct )

router.post('/createProduct',upload.single('image'),validate(addProductSchema), createProductController )



export default router;
