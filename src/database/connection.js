import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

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

const testConnection = async () => {
  try {
    console.log("Banco de dados conectado!");
  } catch (error) {
    console.error("Banco de dados não conectado.");
  }
};

export { sequelize, testConnection };
