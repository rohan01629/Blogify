const User = require("../models/User");
const generateToken = require("../utils/generateToken");

//user registration

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    //validate input
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    //check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }
    //create user
    const user = await User.create({
      name,
      email,
      password,
    });
    //send response
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
};

//user login

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    //validate input
    if (!email || !password) {
      return res.status(400).json({ message: "Email and Password required" });
    }
    //find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }
    //match password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    //send token
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
};
module.exports = { registerUser, loginUser };
