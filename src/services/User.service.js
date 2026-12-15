import { UserEntity } from "../entities/user.entity.js";
import { SUCESS, ERRORS } from "../shared/messages.js";
import bcrypt from "bcrypt";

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
}
