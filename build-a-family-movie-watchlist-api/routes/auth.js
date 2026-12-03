import { Router } from "express";
import { findByUsername } from "../utils/db.js";
import { signToken } from "../utils/jwt.js";
import bcrypt from "bcryptjs";

const router = Router();

router.post("/login", async (req, res) => {
    if (!req.body || !req.body.username || !req.body.password){
        res.status(400).json({"error": "Password and Username must be provided"});
        return
    }
    const { username, password } = req.body;
    const user = findByUsername(username);
    if (!user){
        res.status(401).json({"error": "Username not found"});
        return
    }
    const match = await bcrypt.compare(password, user.passwordHash)
    if (!match){
        res.status(401).json({"error": "Incorrect password"});
        return
    }
    const token = signToken(user);
    res.status(200).json({"message": "login successful", token});
});

export default router;
