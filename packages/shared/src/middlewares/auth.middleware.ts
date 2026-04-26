import { NextFunction, Request, Response } from "express";
import status from "http-status";
import jwt from "jsonwebtoken";

interface JwtPayload {
    email: string;
}

export const authenticateMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies.token;
        const jwtSecret: string = process.env.JWT_SECRET || "";
        const decoded = jwt.verify(token, jwtSecret) as JwtPayload;

        if (!decoded || !decoded.email) {
            throw new Error("Invalid Token");
        }
        req.userEmail = decoded.email;
        next();
    } catch (err: any) {
        if (err.message === "Invalid Token") {
            return res.status(status.BAD_REQUEST).json({ message: "Invalid Token" });
        }
    }
};