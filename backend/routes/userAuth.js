import jwt from 'jsonwebtoken';
import "dotenv/config";

const authenticationToken = (req, res, next) => {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

    // console.log("Received Token:", token);  // 
    if (!token) {
        return res.status(401).json({ message: "Access Denied. No token provided." });
    }

    jwt.verify(token, process.env.JWT_SECRETKEY, (err, user) => {
        if (err) {
            return res.status(403).json({ 
            message: err.name === "TokenExpiredError" ? "Token expired. Please Login Again" : "Invalid Token" 
        });
        }

        req.user = user;
        next();
    });
};

export default authenticationToken;