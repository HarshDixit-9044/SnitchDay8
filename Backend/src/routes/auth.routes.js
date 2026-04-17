import { Router } from "express";
import { validateRegisterUser, validateLoginUser } from "../validator/auth.validator.js";
import { register,login,googleCallback,getMe } from "../controllers/auth.controller.js";
import passport from "passport";
import { config } from "../config/config.js";
import { authenticateUser } from "../middlewares/auth.middleware.js";

const authRouter=Router();

authRouter.post("/register",validateRegisterUser,register)

authRouter.post("/login", validateLoginUser, login)

authRouter.get("/google",
    passport.authenticate("google",{scope:["profile","email"]}));

authRouter.get("/google/callback",
    passport.authenticate("google",{
    session:false,
    failureRedirect: config.NODE_ENV == "development" ? "http://localhost:5173/login" : "/login"
    }),
    googleCallback
    );

/**
 * @route GET /api/auth/me
 * @description Get the authenticated user's profile
 * @access Private
 */
authRouter.get('/me', authenticateUser, getMe)

export default authRouter;