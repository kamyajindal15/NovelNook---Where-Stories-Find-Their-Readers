import express from "express";
const router = express.Router();
import User from "../models/user.js"; 
import "dotenv/config";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import authenticationToken from "./userAuth.js";
// Sign Up
router.post("/sign-up", async (req, res) => {
    try {
        const { username, email, password, address } = req.body;

        if (!username || !email || !password || !address) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check username length
        if (username.length < 4) {
            return res.status(400).json({ message: "Username length should be at least 4" });
        }

        // Check existing username
        const existingUsername = await User.findOne({ username });
        if (existingUsername) {
            return res.status(400).json({ message: "Username already exists" });
        }

        // Check existing email
        const existingEmail = await User.findOne({ email });
        if (existingEmail) {  
            return res.status(400).json({ message: "Email already exists" });
        }

        // Check password length
        if (password.length < 6) {
            return res.status(400).json({ message: "Password length should be at least 6" });
        }
        
        const hashPass = await bcrypt.hash(password, 10);
        const newUser = new User({
            username: username,
            email: email,
            password: hashPass,
            address: address
        });

        await newUser.save();
        return res.status(200).json({ message: "SignUp Successful" });

    } catch (error) {
        console.error("Sign-up error:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

// Sign In
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Check if user exists
        const existingUser = await User.findOne({ username });
        if (!existingUser) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, existingUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        // Generate JWT Token
        const authClaims = {
            name: existingUser.username,
            role: existingUser.role
        };

        const token = jwt.sign(authClaims, process.env.JWT_SECRETKEY, {
            expiresIn: "30d",
        });

        // Send response
        return res.status(200).json({ 
            id: existingUser._id,
            role: existingUser.role, 
            token: token,
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

// Get User Information
router.get("/get-user-information", authenticationToken, async (req, res) => {
    try {
        const {id} = req.headers;
        const data = await User.findById(id);

        if (!data) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json(data);
    } catch (error) {
        console.error("Get User Information Error:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

//Update Address
router.put("/update-address", authenticationToken, async(req, res) => {
    try {
        const {id} = req.headers;
        const {address} = req.body;
        await User.findByIdAndUpdate(id, {address: address });
        return res.status(200).json({ message: "Address Updated Successfully" });
    } catch (error) {
        console.error("Update Address Error: ", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});
export default router;
