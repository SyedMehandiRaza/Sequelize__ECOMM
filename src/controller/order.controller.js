import { Cart, Order, OrderItem, Product } from "../model/index.js";
import jwt from "jsonwebtoken";

const getUserIdFromToken = (req) => {
  try {
    const token = req.cookies.token;
    if (!token) return null;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded.id;
  } catch {
    return null;
  }
};

export const handleSuccessfulPayment = async (req, res) => {
  const userId = getUserIdFromToken(req);
  if (!userId) return res.redirect("/api/auth/login");

  try {
    const cartItems = await Cart.findAll({
      where: { userId },
      include: ['Product'],
    });

    if (!cartItems.length) return res.redirect("/api/cart");

    let totalAmount = 0;

    for (const item of cartItems) {
      totalAmount += parseFloat(item.Product.price) * item.quantity;
    }

    const order = await Order.create({
      userId,
      totalAmount,
      status: "paid",
    });

    for (const item of cartItems) {
      const product = item.Product;

      product.stock -= item.quantity;
      await product.save();

      await OrderItem.create({
        orderId: order.id,
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    await Cart.destroy({ where: { userId } });

    return res.redirect('/api/auth/home');
  } catch (error) {
    console.error("Error placing order:", error);
    return res.status(500).send("Order processing failed.");
  }
};
