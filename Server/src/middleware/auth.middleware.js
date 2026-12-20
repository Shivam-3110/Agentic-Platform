import jwt from "jsonwebtoken";
import { UserModel } from "../models/user.model.js";


export async function requireAuth(req,res,next){
    try {
        const token = req.cookies?.token;
        if(!token){
            return res.status(401).json({
                error:"Authentication required"
            });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await UserModel.findById(decoded.userId ?? decoded.sub).select("-passwordHash").lean()
        if(!user){
            return res.status(401).json({
                error:"user not found"
            });

        }
        req.user = user;
        next()
    } catch (error) {
        return res.status(401).json({ error: 'Invalid or expired token.' });
    }
}