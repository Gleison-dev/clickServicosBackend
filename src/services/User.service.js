import { UserEntity } from "../entities/user.entity.js";
import { SUCESS, ERRORS } from "../shared/messages.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

class UserService {
  async createUserService(first_name, last_name, email, password, role) {
    //VERIFICANDO SE O USUARIO JÁ EXISTE
    const verifyUserExists = await UserEntity.findOne({
      where: { email },
    });
    // SE EXISTIR CAUSA ERRO COM STATUS 409
    if (verifyUserExists) {
      const error = new Error(`Usuário ${ERRORS.ALREADY_EXISTS}`);
      error.status = 409;
      throw error;
    }
    // CRIPTOGRANDO A SENHA DO USUARIO
    const hashedPassword = await bcrypt.hash(password, 10);
    // CRIANDO O USUARIO NO BANCO DE DADOS
    const createUser = await UserEntity.create({
      first_name,
      last_name,
      email,
      password: hashedPassword,
      role,
    });
    return `Usuário ${SUCESS.CREATE}`;
  }

  async loginUserService(email, password) {
    const user = await UserEntity.findOne({
      where: {
        email,
      },
    });
    if (!user) {
      const error = new Error(`Usuário ${ERRORS.NOT_FOUND}`);
      error.status = 409;
      throw error;
    }
    const verifyPassword = await bcrypt.compare(password, user.password);
    if (!verifyPassword) {
      const error = new Error(`${ERRORS.EMAIL_PASSWORD_INCORRECT}`);
      error.status = 401;
      throw error;
    }
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );
    return { token: token, role: user.role };
  }

  async getAllUsersService() {
    const allUsers = await UserEntity.findAll({
      attributes: ["first_name", "last_name", "email"],
    });
    return allUsers;
  }

  async getUserByIdService(id) {
    const user = await UserEntity.findByPk(id, {
      attributes: ["first_name", "last_name", "email"],
    });
    if (!user) {
      const error = new Error(`Usuário ${ERRORS.NOT_FOUND}`);
      error.status = 409;
      throw error;
    }
    return user;
  }

  async updateEmailService(id, newEmail) {
    const user = await UserEntity.findByPk(id);
    if (!user) {
      const error = new Error(`Usuário ${ERRORS.NOT_FOUND}`);
      error.status = 409;
      throw error;
    }

    user.email = newEmail;
    await user.save();

    return `Usuário ${SUCESS.UPDATE}`;
  }

  async updatePasswordService(id, actualPassword, newPassword) {
    const user = await UserEntity.findByPk(id);
    if (!user) {
      const error = new Error(`Usuário ${ERRORS.NOT_FOUND}`);
      error.status = 409;
      throw error;
    }

    const comparePassword = await bcrypt.compare(actualPassword, user.password);
    if (!comparePassword) {
      const error = new Error(`Senha incorreta. Tente novamente!`);
      error.status = 401;
      throw error;
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return `Senha ${SUCESS.UPDATE}`;
  }

  async deleteUserService(id, password) {
    const user = await UserEntity.findByPk(id);
    if (!user) {
      const error = new Error(`Usuário ${ERRORS.NOT_FOUND}`);
      error.status = 409;
      throw error;
    }
    const verifyPassword = await bcrypt.compare(password, user.password);
    if (!verifyPassword) {
      const error = new Error(`${ERRORS.EMAIL_PASSWORD_INCORRECT}`);
      error.status = 401;
      throw error;
    }
    const deleteUser = await UserEntity.destroy({
      where: {
        id,
      },
    });
    return `Usuário ${SUCESS.DELETE}`;
  }
}

export { UserService };
