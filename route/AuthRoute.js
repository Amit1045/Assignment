import express from "express";

const router = express.Router()

let users = [];

// Signup API
router.post("/signup", (req, res) => {
    const { email, username, password } = req.body;
  
    if (!email || !username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
  
    // Check if user already exists
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
  
    // Save user
    users.push({ email, username, password });
    return res.status(201).json({ message: "Signup successful! Please login." });
  })

// Login API
router.post("/login",(req,res)=>{
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }
  
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
  
    return res.status(200).json({ message: `Welcome back, ${user.username}!` });

})


//  Forgot Password API
router.post("/forgot_password", (req, res) => {
    const { email, newPassword } = req.body;
  
    if (!email || !newPassword) {
      return res.status(400).json({ message: "Email and new password required" });
    }
  
    const user = users.find((u) => u.email === email);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
  
    // Update password
    user.password = newPassword;
    return res.status(200).json({ message: "Password updated successfully" });
  });
  


export default router
