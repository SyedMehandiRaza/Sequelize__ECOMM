import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.config.js";
import userModel from "./user.model.js";
import productModel from "./product.model.js";
import cartModel from "./cart.model.js";
import orderModel from "./order.model.js";
import orderItemModel from "./orderItem.model.js";

const User = userModel(sequelize, DataTypes);
const Product = productModel(sequelize, DataTypes);
const Cart = cartModel(sequelize, DataTypes);
const Order = orderModel(sequelize, DataTypes);
const OrderItem = orderItemModel(sequelize, DataTypes);

User.hasMany(Cart, { foreignKey: "userId", onDelete: "CASCADE" });
Cart.belongsTo(User, { foreignKey: "userId", as: "User" });

Product.hasMany(Cart, { foreignKey: "productId", onDelete: "CASCADE" });
Cart.belongsTo(Product, { foreignKey: "productId", as: "Product" });

User.hasMany(Order, { foreignKey: "userId", onDelete: "CASCADE" });
Order.belongsTo(User, { foreignKey: "userId" });

Order.hasMany(OrderItem, { foreignKey: "orderId", onDelete: "CASCADE" });
OrderItem.belongsTo(Order, { foreignKey: "orderId" });

Product.hasMany(OrderItem, { foreignKey: "productId", onDelete: "CASCADE" });
OrderItem.belongsTo(Product, { foreignKey: "productId" });

export { sequelize, User, Product, Cart, Order, OrderItem };
