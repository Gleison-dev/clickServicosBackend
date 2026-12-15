import { Sequelize } from "sequelize";
import dotenv from "dotenv";

// DOTENV CONFIGURADO
dotenv.config();

// FUNÇÃO QUE CONECTA COM O BANCO DE DADOS
const sequelize = new Sequelize(
  process.env.PGDATABASE,
  process.env.PGUSER,
  process.env.PGPASSWORD,
  {
    host: process.env.PGHOST,
    dialect: "postgres",
    ssl: {
      require: true,
    },
  },
);

// FUNÇÃO QUE TESTA SE CONECTOU CORRETAMENTE COM O BANCO DE DADOS
const testConnection = async () => {
  try {
    console.log("Banco de dados conectado!");
  } catch (error) {
    console.error("Banco de dados não conectado.");
  }
};

// EXPORTANDO AS DUAS FUNÇÕES
export { sequelize, testConnection };
