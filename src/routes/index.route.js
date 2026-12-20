import { Router } from "express";
import { userRouter } from "./user.route.js";

// ROTEADOR INDEX CRIADO
const router = Router();

// USANDO O ROTEADOR DO USUÁRIO
router.use(userRouter);

// EXPORTANDO O ROTEADOR PRINCIPAL
export { router };
