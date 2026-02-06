

import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";
import sendEmail from "../Utilities/email.js";


export const createAccount = async (req, res) => {
    // index.js se create-account wali poori logic yahan copy-paste kar dein
    console.log("post method callled")
    try {

        const { username, email, password } = req.body;


        if (!username) {

            return res.status(400).json({ error: true, message: "Full name is required!" })
        }


        if (!email) {
            return res.status(400).json({ error: true, message: "user email is required!" })
        }

        if (!password) {
            return res.status(400).json({ error: true, message: "user password is required!" })
        }

        const isUser = await User.findOne({ email: email });

        if (isUser) {
            return res.status(400).json({ error: true, message: "User already exists with this email!" });
        }

        const newUser = new User({ username, email, password });
        await newUser.save();

        const accessToken = jwt.sign(
            { user: newUser },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '3600m' }
        );

        return res.status(201).json({
            error: false,
            newUser,
            accessToken,
            message: "Registration Successful Bhaai!"
        });
    } catch (error) {

        return res.status(500).json({ error: true, message: "Internal Server Erroreee" });
    }

};



export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email) {
            return res.status(400).json({ error: true, message: "user email is required!" })
        }

        if (!password) {
            return res.status(400).json({ error: true, message: "user password is required!" })
        }

        const userInfo = await User.findOne({ email: email, password: password });
        console.log(userInfo)
        // console.log(userInfo.email)

        if (!userInfo) {
            return res.status(401).json({ error: true, message: "Invalid email or password!" });
        }


        const user = { user: userInfo };
        const accessToken = jwt.sign(
            user,
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '3600m' }
        );

        return res.status(200).json({
            error: false,
            email: userInfo.email,
            name: userInfo.username,
            accessToken,
            message: "Login Successful!"
        });

    } catch (error) {
        return res.status(500).json({ error: true, message: "Internal Server Error" });
    }
};


export const forgetPassword = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: true, message: "Email is required" });
    }

    // Checking user exist karta hai ya nahi
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(404).json({ error: true, message: "User not found with this email" });
    }

    // 6-digit random OTP generation
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Database mein save karrha (10 minutes validity ke liye)
    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    try {
        await sendEmail({
            email: user.email,
            subject: 'Password Reset OTP - Notes App',
            message: `Vro ! Your OTP for password reset is: ${otp}. This OTP will expire in 10 minutes!! \n Come on hurry up!`
        });

        return res.json({ error: false, message: "OTP sent to your email! Please check your inbox." });
    } catch (err) {
        // Agar email fail ho jaye toh database se OTP saaf kar dein
        user.otp = undefined;
        user.otpExpires = undefined;
        await user.save();
        return res.status(500).json({ error: true, message: "Error sending email. Please try again later." });
    }
};


export const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
    
        if (!email || !otp || !newPassword) {
            return res.status(400).json({ error: true, message: "All fields are required" });
        }
    
        // User dhondain aur OTP match karein
        const user = await User.findOne({ 
            email, 
            otp, 
            otpExpires: { $gt: Date.now() } // Checking ke OTP expire na hua ho
        });
    
        if (!user) {
            return res.status(400).json({ error: true, message: "Invalid OTP or OTP has expired" });
        }
    
        // Password update 
        user.password = newPassword; 
        user.otp = undefined; // OTP saaf kardengy
        user.otpExpires = undefined;
        await user.save();
    
        return res.json({ error: false, message: "Password reset successful! You can now login with your new password." });
    }
     catch (error) {
        return res.status(500).json({ error: true, message: "Internal Server Error while resetting password!" });
    }
};


export const getUserDetails = async (req, res) => {
     console.log("this is get user bro !")
    try {
        const { user } = req.user;

        if (!user) {
            return res.status(404).json({ error: true, message: "User not found!" });
        }

        return res.status(200).json({
            error: false,
            user,
            message: "User fetched successfully!"
        });

    } catch (error) {
        return res.status(500).json({ error: true, message: "Internal Server Error while fetching user!" });
    }
}

