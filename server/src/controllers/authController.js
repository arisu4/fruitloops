
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";

import User from "../models/User.js";
import UserSession from "../models/UserSession.js";

const generateToken = (userId, sessionId) => {
  return jwt.sign(
    {
      userId,
      sessionId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

const createUserSession = async (userId) => {
  const sessionId = crypto.randomUUID();

  const validFrom = new Date();
  const validTo = new Date(
    validFrom.getTime() + 7 * 24 * 60 * 60 * 1000
  );

  await UserSession.create({
    user_id: userId,
    session_id: sessionId,
    valid_from: validFrom,
    valid_to: validTo,
    active: true,
  });

  return generateToken(userId, sessionId);
};

// REGISTER
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Username, email and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email: email.toLowerCase(),
      password: hashedPassword,
      balance: 10000,
    });

    const token = await createUserSession(user._id);

    res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        balance: user.balance,
      },
    });
  } catch (error) {
    console.error("Register error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = await createUserSession(user._id);

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        balance: user.balance,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// LOGOUT
export const logout = async (req, res) => {
  try {
    await UserSession.findOneAndUpdate(
      {
        session_id: req.session.session_id,
        user_id: req.user._id,
      },
      {
        active: false,
      }
    );

    res.json({
      message: "Logout successful",
    });
  } catch (error) {
    console.error("Logout error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// CURRENT USER
export const me = async (req, res) => {
  res.json({
    user: req.user,
  });
};
