import { testConnection } from "./database/connection.js";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// DOTENV CONFIGURADO
dotenv.config();

const app = express();
const port = process.env.SV_PORT;

// APP USANDO CORS
app.use(cors());
app.use(express.json());

// SERVIDOR OUVINDO A PORTA
app.listen(port, () => {
  testConnection();
  console.log("Servidor rodando!");
});
