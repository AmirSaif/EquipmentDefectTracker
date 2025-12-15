import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";

export const register = async (req, res) => {
  const { name, email, password, role, manager_project_ids } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const user = new User({ name, email, password, role, manager_project_ids });
  await user.save();

  res.status(201).json({
    message: "User created",
    user: {
      id: user._id,
      email: user.email,
      role: user.role
    }
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Authentication failed" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Authentication failed" });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role, manager_project_ids: user.manager_project_ids },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({ token,user:{
        id:user._id, name:user.name, email:user.email, role:user.role, is_active:user.is_active
    } });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};