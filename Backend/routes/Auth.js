import express from "express";
import User from "../Models/User.js";
import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";

const router = express.Router();

// Register User

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);
    res.status(201).json({
        id: user._id,
        name: user.name,
        email: user.email,
        token,
     });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


// login user
router.post("/login", async(req,res)=>{
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ message: "please fill all the fields" })
        }

        const user = await User.findOne({ email })

        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ message: "invalid credentials" })
        }

        const token = generateToken(user._id)
        // Fixed: res.status(200).json (not res.json(200).json)
        res.status(200).json({
            id: user._id,
            username: user.username,
            email: user.email,
            token,
        })

    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

//me
router.get("/me",async(req, res)=>{
    res.status(200).json(req.user)
})
// generate jwt token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "1d",
    });
};

export default router;