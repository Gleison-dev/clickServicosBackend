import { Router } from "express";
import { userRouter } from "./user.route.js";
import { serviceRouter } from "./service.route.js";

// ROTEADOR INDEX CRIADO
const router = Router();

// USANDO O ROTEADOR DO USUÁRIO
router.use(userRouter);

// USANDO O ROTEADOR DE SERVIÇOS
router.use(serviceRouter);

// EXPORTANDO O ROTEADOR PRINCIPAL
export { router };
