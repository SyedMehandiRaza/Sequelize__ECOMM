import { Cart, Product } from '../model/index.js';
import jwt from 'jsonwebtoken';

const getUserIdFromToken = (req) => {
  const token = req.cookies.token;
  if (!token) return null;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  return decoded.id;
};

export const addToCart = async (req, res) => {
  try {
    const userId = getUserIdFromToken(req);
    if (!userId) return res.redirect("api/auth/login");

    const { productId, quantity } = req.body;

    const existingItem = await Cart.findOne({ where: { userId, productId } });

    if (existingItem) {
      existingItem.quantity += parseInt(quantity);
      await existingItem.save();
    } else {
      await Cart.create({
        userId,
        productId,
        quantity
      });
    }

    return res.redirect('/api/cart'); 
  } catch (error) {
    console.error("Error adding to cart:", error);
    res.status(500).send("Internal Server Error");
  }
};

export const getCartPage = async (req, res) => {
  try {
    const userId = getUserIdFromToken(req);
    if (!userId) return res.redirect("api/auth/login");

    const cartItems = await Cart.findAll({
      where: { userId },
      include: [
        {
          model: Product,
          as: 'Product',
        }
      ]
    });

    const isAuthenticated = req.cookies && req.cookies.token ? true : false;

    const total = cartItems.reduce((acc, item) => {
      return acc + (item.Product.price * item.quantity);
    }, 0);

    return res.render("cart.ejs", {
      cartItems,
      total,
      isAuthenticated
    });
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.redirect("/api/auth/login");
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const userId = getUserIdFromToken(req);
    if (!userId) return res.redirect("/login");

    const cartId = req.params.id;

    const cartItem = await Cart.findOne({ where: { id: cartId, userId } });
    if (!cartItem) return res.render("cart.ejs", { message: "Cart item not found" });

    await cartItem.destroy();
    return res.redirect("/api/cart");
  } catch (error) {
    console.error("Error removing item from cart:", error);
    res.status(500).send("Internal Server Error");
  }
};


export const updateCartQuantity = async (req, res) => {
  try {
    const userId = getUserIdFromToken(req);
    if (!userId) return res.redirect("/login");

    const { cartId, action } = req.body;

    const cartItem = await Cart.findOne({ where: { id: cartId, userId } });
    if (!cartItem) return res.status(404).send("Cart item not found");

    if (action === "increment") {
      cartItem.quantity += 1;
    } else if (action === "decrement" && cartItem.quantity > 1) {
      cartItem.quantity -= 1;
    }

    await cartItem.save();
    return res.redirect("/api/cart");
  } catch (error) {
    console.error("Error updating cart:", error);
    res.status(500).send("Internal Server Error");
  }
};
