import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { validateRegister, validateLogin } from "../utils/validate.js";


const generateToken = (user) => {
return jwt.sign(
{ id: user._id, email: user.email, username: user.username },
process.env.JWT_SECRET,
{ expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
);
};


// @desc Register new user
// @route POST /api/auth/register
// @access Public
export const register = asyncHandler(async (req, res) => {
const { username, email, password } = req.body;


const validationError = validateRegister({ username, email, password });
if (validationError) return res.status(400).json({ message: validationError });


const existing = await User.findOne({ email });
if (existing) return res.status(409).json({ message: "Email already in use" });


// hash password
const salt = await bcrypt.genSalt(10);
const hashed = await bcrypt.hash(password, salt);


const user = await User.create({ username, email, password: hashed });
if (!user) return res.status(500).json({ message: "Failed to create user" });


res.status(201).json({ message: "Registration successful" });
});


// @desc Login user and return JWT
// @route POST /api/auth/login
// @access Public
export const login = asyncHandler(async (req, res) => {
const { email, password } = req.body;
const validationError = validateLogin({ email, password });
if (validationError) return res.status(400).json({ message: validationError });


const user = await User.findOne({ email });
if (!user) return res.status(401).json({ message: "Invalid credentials" });


const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });


const token = generateToken(user);
res.json({ token, expiresIn: process.env.JWT_EXPIRES_IN || "1d" });
});