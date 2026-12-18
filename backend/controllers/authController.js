import User from "../model/User.js";
import jwt from "jsonwebtoken";

// JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// @description : User Register
// @route Post : /api/auth/register
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(404).json({ message: "User is already exist" });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      return res.status(404).json({ message: "User is already exist" });
    }
  } catch (error) {
    console.log(error);
  }
};

// @description : User Login
// @route Post : /api/auth/login
export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id),
      });
    } else {
      return res.status(404).json({ message: "invalid email or password" });
    }
  } catch (error) {
    console.log(error);
  }
};

// @description : User Profile
// @route Post : /api/auth/profile
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById("6b1fcef23ae07a33e70c1b7b").select(
      "-password",
    );
    console.log(user);
    res.json(user);
  } catch (error) {
    console.log(error);
  }
};
