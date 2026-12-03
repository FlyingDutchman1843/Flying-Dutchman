import { verifyToken } from "../utils/jwt.js";

export function authenticate(req, res, next){
    if (!req.headers.authorization){
        res.status(401).json({"error": "No token provided."});
        return
        }
    const token = req.headers.authorization.startsWith("Bearer ")? req.headers.authorization.split(" ")[1]: null;
    if (!token || !verifyToken(token)){
        res.status(401).json({"error": "Invalid or expired token."});
        return
        }
    req.user = verifyToken(token);
    next();
    }