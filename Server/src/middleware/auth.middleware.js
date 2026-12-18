import jwt from "jsonwebtoken";
import { UserModel } from "../models/user.model";


export async function requireAuth(req,res,next){
    try {
        const token = req.cookies?.token;
        if(!token){
            return res.status(401).json({
                error:"Authentication required"
            });
        }
        const decoed = jwt.verify(token,process.env.JWT_SECRET)
        const user = await UserModel.findById(decoded.userId).select("-passwordHash").lean()
        if(!user){
            return res.status(401).json({
                error:"user not found"
            });

        }
        req.user = user;
        next()
    } catch (error) {
        console.log(error);
    }
}