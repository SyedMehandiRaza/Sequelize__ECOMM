import express from 'express';
import "./src/config/db.config.js"
import authRoute from './src/route/user.route.js'
import { sequelize } from './src/config/db.config.js';
import cookieParser from 'cookie-parser';
import productRoute from './src/route/product.route.js'
import cartRoute from './src/route/cart.route.js';
import orderRoute from "./src/route/order.route.js";
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

app.get('/',(req, res) => {
    res.send('hell');
})


app.use(express.static('public'))
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser());


app.use('/api/auth', authRoute);
app.use('/api/products',productRoute);
app.use('/api/cart', cartRoute)
app.use("/api/order", orderRoute);


await sequelize.sync()
console.log("DataBase Synced");


const PORT = 8000;
app.listen(PORT, () => {
    console.log(`server is listening on port: ${PORT}`);
})