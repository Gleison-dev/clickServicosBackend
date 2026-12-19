import { createUser, login } from "../controllers/user.controller.js";
import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.post("/createUser", createUser);
userRouter.post("/login", login);

export { userRouter };
