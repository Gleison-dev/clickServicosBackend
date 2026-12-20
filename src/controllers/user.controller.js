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
    const { email, password } = req.body; // PEGANDO OS DADOS DO BODY
    const user = await instanceUserService.loginUserService(email, password);
    return res.status(200).json({ user }); // RETORNANDO STATUS(200) E JSON
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message }); // RETORNO CASO DER ERRO
  }
};

// CONTROLAR DE LISTAR TODOS OS USUÁRIOS
const getAllUsers = async (req, res) => {
  try {
    const users = await instanceUserService.getAllUsers();
    return res.status(200).json({ users }); // RETORNANDO STATUS(200) E JSON
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message }); // RETORNO CASO DER ERRO
  }
};

// EXPORTANDO TODOS OS CONTROLADORES
export { createUser, login, getAllUsers };
