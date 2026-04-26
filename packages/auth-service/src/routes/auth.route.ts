import express from "express";
import authController from "../controllers/auth.controller.js";
const router = express.Router();

//route for sign up
router.post("/signup", authController.signupController);

//route for sign in
router.post("/signin", authController.signinController);

export default router;