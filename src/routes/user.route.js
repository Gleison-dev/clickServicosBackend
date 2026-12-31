import adminMiddleware from "../middlewares/admin.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
  createUser,
  getAllUsers,
  login,
  getUserById,
  updateEmail,
  deleteUser,
  updatePassword,
} from "../controllers/user.controller.js";
import { Router } from "express";

const userRouter = Router();

userRouter.post("/createUser", createUser); // ROTA PARA CRIAÇÃO DE USUÁRIO
userRouter.post("/login", login); // ROTA DE LOGIN
userRouter.get("/users", authMiddleware, adminMiddleware, getAllUsers); // ROTA PARA LISTAR TODOS OS USUÁRIOS
userRouter.get("/user", authMiddleware, getUserById); // ROTA PARA LISTAR USUÁRIO POR ID (QUERY)
userRouter.patch("/updateEmail", authMiddleware, updateEmail); // ROTA PARA ATUALIZAR E-MAIL
userRouter.patch("/updatePassword", authMiddleware, updatePassword); // ROTA PARA ATUALIZAR SENHA
userRouter.delete("/deleteUser", authMiddleware, deleteUser); // ROTA PARA DELETAR USUÁRIO

// EXPORTANDO ROTEADOR DE USUÁRIO
export { userRouter };
