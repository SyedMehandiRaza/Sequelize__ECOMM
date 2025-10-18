import bcrypt from "bcrypt";
import { Product, User } from "../model/index.js";
import jwt from "jsonwebtoken";

export const renderHome = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 8;
  const offset = (page - 1) * limit;

  try {
    const { count, rows: products } = await Product.findAndCountAll({
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    const totalPages = Math.ceil(count / limit);

    res.render("home.ejs", {
      products,
      currentPage: page,
      totalPages,
      isAuthenticated: req.cookies && req.cookies.token ? true : false,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

export const renderRegister = (req, res) => {
  const isAuthenticated = req.cookies.token ? true : false;
  return res.render("register.ejs", { isAuthenticated });
};

export const renderLogin = (req, res) => {
  const isAuthenticated = req.cookies.token ? true : false;

  console.log(isAuthenticated);
  return res.render("login.ejs", { isAuthenticated });
};

export const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log(name, email, password);

    const existUser = await User.findOne({ where: { email } });
    if (existUser)
      return res.status(409).json("Already registered, Please Login");

    const hashPass = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name,
      email,
      password: hashPass,
      role: "buyer",
    });

    const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.cookie("token", token);

    return res.status(201).json({
      name,
      email,
      password: hashPass,
      token,
      role: "buyer",
    });
  } catch (error) {
    console.error("Error from register Controller:", error);
    return res.status(500).json(error);
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (!existingUser)
      return res.render("login.ejs", { msg: "Invalid Credentials" });

    const match = await bcrypt.compare(password, existingUser.password);

    if (!match) return res.render("login.ejs", { msg: "Invalid Credentials" });

    const token = jwt.sign({ id: existingUser.id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.cookie("token", token, { httpOnly: true });
    res.redirect("/api/auth/home");
  } catch (error) {
    console.error("Error in login controller:", error);
    return res.status(500).json("error fro login controller:", error);
  }
};

export const logoutController = async (req, res) => {
  try {
    for (const cookieName in req.cookies) {
      res.clearCookie(cookieName);
    }
    return res.redirect("/api/auth/login");
  } catch (error) {
    console.error("Error in logout Controller:", error);
    return res.render("home.ejs", { msg: "Logout Failed" });
  }
};
