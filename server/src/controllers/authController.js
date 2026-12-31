import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ExhibitorProfile from "../models/ExhibitorProfile.js";

const signToken = (user) =>
  jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

// POST /api/auth/register -> Always creates an attendee account
export const registerAttendee = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required." });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      passwordHash,
      role: "attendee",
    });

    return res.status(201).json({
      token: signToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: "Failed to register attendee.", error: err.message });
  }
};

// POST /api/auth/register-exhibitor -> Creates exhibitor account + initial profile
export const registerExhibitor = async (req, res) => {
  try {
    const { name, email, password, companyName, category, products } = req.body;
    if (!name || !email || !password || !companyName || !category) {
      return res.status(400).json({
        message: "Contact name, email, password, company name, and category are required.",
      });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      passwordHash,
      role: "exhibitor",
      companyName: companyName.trim(),
    });

    await ExhibitorProfile.create({
      userId: user._id,
      companyName: companyName.trim(),
      category: category.trim(),
      contactEmail: email.toLowerCase().trim(),
      products: products?.trim() || "",
      status: "pending",
    });

    return res.status(201).json({
      token: signToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: "Failed to register company.", error: err.message });
  }
};

// POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    return res.json({
      token: signToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: "Login failed.", error: err.message });
  }
};

// POST /api/auth/forgot-password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase().trim() });

    if (user) {
      const rawToken = crypto.randomBytes(32).toString("hex");
      user.resetToken = crypto.createHash("sha256").update(rawToken).digest("hex");
      user.resetTokenExpires = new Date(Date.now() + 1000 * 60 * 30);
      await user.save();
    }

    return res.json({
      message: "If an account exists for that email, reset instructions have been sent.",
    });
  } catch (err) {
    return res.status(500).json({ message: "Reset request failed.", error: err.message });
  }
};
