import type { Request, Response } from "express";
import status from "http-status";
import authService from "../services/auth.service.js";
import jwt from "jsonwebtoken";

const signinController = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const userEmail = await authService.signInService(email, password);
        const jwtSecret: string = process.env.JWT_SECRET || "";
        const token = jwt.sign({ userEmail }, jwtSecret, { expiresIn: "1d" });
        res.cookie("token", token, { secure: true, httpOnly: true, sameSite: "strict" });
        return res.status(status.OK).json({ message: "Sign In Success" });
    } catch (err: any) {
        console.log("Error", err);

        if (err.message === "User Not Found" || err.message === "Invalid Credentials") {
            return res.status(status.BAD_REQUEST).json({ message: "Invalid Credentials" });
        }
        return res.status(status.INTERNAL_SERVER_ERROR).json({ message: "Internal Server Error" });
    }
}

const signupController = async (req: Request, res: Response) => {
    try {
        const { email, password, name } = req.body;
        await authService.signUpService(email, password, name);
        const jwtSecret: string = process.env.JWT_SECRET || "";
        const token = jwt.sign({ email }, jwtSecret, { expiresIn: "1d" });
        res.cookie("token", token, { secure: true, httpOnly: true, sameSite: "strict" });
        return res.status(status.OK).json({ message: "Sign Up Success" });
    } catch (err: any) {
        if (err.message === "Invalid Credentials") {
            return res.status(status.BAD_REQUEST).json({ message: "Invalid Credentials" });
        }
        if (err.message === "Email already exists") {
            return res.status(status.CONFLICT).json({ message: "Email Already Signed Up" });
        }
        return res.status(status.INTERNAL_SERVER_ERROR).json({ message: "Internal Server Error" });
    }
}



const authController = { signinController, signupController };

export default authController;