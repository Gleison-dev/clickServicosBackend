import authMiddleware from "../middlewares/auth.middleware.js";
import {
  createService,
  getAllServices,
  getServiceByTitle,
  updateService,
  deleteService,
} from "../controllers/service.controller.js";
import { Router } from "express";

const serviceRouter = Router();

serviceRouter.post("/createService", authMiddleware, createService); // CRIAR SERVIÇO
serviceRouter.get("/services", authMiddleware, getAllServices); // LISTAR TODOS OS SERVIÇOS
serviceRouter.get("/serviceByTitle", authMiddleware, getServiceByTitle); // LISTAR SERVIÇO PELO TÍTULO
serviceRouter.put("/updateService", authMiddleware, updateService); // ATUALIZAR SERVIÇO
serviceRouter.delete("/deleteService", authMiddleware, deleteService); // DELETAR SERVIÇO

export { serviceRouter };
