import {Product} from '../model/index.js'
import cloudinary from '../config/cloudinary.config.js';

export const renderCreateProduct = (req, res) => {
  const isAuthenticated = req.cookies && req.cookies.token ? true : false;
    return res.render('addProduct.ejs', { isAuthenticated });
}

export const createProductController = async (req, res) => {
    try {
        console.log(req.file);
        
        const uploadRes = await cloudinary.uploader.upload(req.file.path);
        const image = uploadRes.secure_url;
        if (!req.file) {
            return res.status(400).send("No file uploaded");
        }
        const {name, price, description, stock, category} = req.body;
        const newProduct = await Product.create({ name, price, description, stock, category,imageUrl: image });
        console.log("Product created now", newProduct);
        return res.redirect("/api/auth/home")
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("internal server error");
    }
}
