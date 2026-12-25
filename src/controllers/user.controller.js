import { UserService } from "../services/User.service.js";

const instanceUserService = new UserService();

// CONTROLADOR DE CRIAR USUÁRIO
const createUser = async (req, res) => {
  try {
    const { first_name, last_name, email, password, role } = req.body; // PEGANDO OS DADOS DO BODY
    const user = await instanceUserService.createUserService(
      first_name,
      last_name,
      email,
      password,
      role,
    );
    return res.status(201).json({ user }); // RETORNANDO STATUS(201) E JSON
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message }); // RETORNO CASO DER ERRO
  }
};

// CONTROLADOR DE LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await instanceUserService.loginUserService(email, password);
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

// CONTROLAR DE LISTAR TODOS OS USUÁRIOS
const getAllUsers = async (req, res) => {
  try {
    const users = await instanceUserService.getAllUsersService();
    return res.status(200).json({ users });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

// LISTAR USUÁRIO POR ID
const getUserById = async (req, res) => {
  try {
    const { id } = req.query;
    const user = await instanceUserService.getUserByIdService(id);
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

// ALTERAR E-MAIL DO USUÁRIO
const updateEmail = async (req, res) => {
  try {
    const { id } = req.query;
    const { newEmail } = req.body;
    const user = await instanceUserService.updateEmailService(id, newEmail);
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

// ALTERAR SENHA DO USUÁRIO
const updatePassword = async (req, res) => {
  try {
    const { id } = req.query;
    const { actualPassword, newPassword } = req.body;
    const user = await instanceUserService.updatePasswordService(
      id,
      actualPassword,
      newPassword,
    );
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

// DELETAR USUÁRIO
const deleteUser = async (req, res) => {
  try {
    const { id } = req.query;
    const { password } = req.body;
    const user = await instanceUserService.deleteUserService(id, password);
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

// EXPORTANDO TODOS OS CONTROLADORES
export {
  createUser,
  login,
  getAllUsers,
  getUserById,
  updateEmail,
  updatePassword,
  deleteUser,
};
