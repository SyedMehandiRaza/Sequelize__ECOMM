import Stripe from 'stripe';
import { Cart, Product } from "../model/index.js";
import jwt from 'jsonwebtoken';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const getUserIdFromToken = (req) => {
  try {
    const token = req.cookies.token;
    if (!token) return null;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded.id;
  } catch (error) {
    return null;
  }
};

export const createCheckoutSession = async (req, res) => {
  const userId = getUserIdFromToken(req);
  if (!userId) return res.redirect("/api/auth/login");

  try {
    const cartItems = await Cart.findAll({
      where: { userId },
      include: ['Product']
    });

    if (!cartItems.length) {
      return res.redirect("/api/cart");
    }

    const lineItems = cartItems.map((item) => ({
      price_data: {
        currency: 'inr',
        product_data: {
          name: item.Product.name,
          
        },
        unit_amount: Math.round(item.Product.price * 100), 
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${req.protocol}://${req.get('host')}/api/order/success`,

      cancel_url: `${req.protocol}://${req.get('host')}/api/cart/cancel`,
    });

    res.redirect(303, session.url);
  } catch (err) {
    console.error("Stripe Checkout Error:", err);
    res.status(500).send("Payment Failed");
  }
};
