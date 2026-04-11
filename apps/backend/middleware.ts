import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import { ADMIN_JWT_SECRET, JWT_SECRET } from "./config";

declare global {
    namespace Express {
        interface Request {
            userId: string;
        }
    }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    const token = header?.split(" ")?.[1];

    if (!token) {
        return res.status(403).json({
            message: "Missing token"
        });
    }

    try {
        const payload = jwt.verify(token, JWT_SECRET) as JwtPayload & { userId: string };
        const { userId } = payload;
        if (userId) {
            req.userId = userId;
            next();
        } else {
            return res.status(403).json({
                message: "Invalid token payload"
            });
        }
    } catch (e) {
        return res.status(403).json({
            message: "Token Malformed"
        });
    }
};

export const adminAuthMiddleware = (req:Request,res:Response,next:NextFunction)=>{
    const header = req.headers.authorization;
    const token = header?.split("")?.[1];

    if(!token){
        return res.status(403).json({
            message: "Missing token"
        })
    }
    try {
        const {userId} = jwt.verify(token,ADMIN_JWT_SECRET)as JwtPayload;
        if(userId){
            req.userId = userId;
        }
        next();
    }catch(e){
        return res.status(403).json({
            message: "Token malformed"
        })
    }

}
