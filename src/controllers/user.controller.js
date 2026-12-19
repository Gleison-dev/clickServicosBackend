import { UserService } from "../services/User.service.js";

const instanceUserService = new UserService();

const createUser = async (req, res) => {
  try {
    const { first_name, last_name, email, password, role } = req.body;
    const user = await instanceUserService.createUserService(
      first_name,
      last_name,
      email,
      password,
      role,
    );
    return res.status(201).json({ user });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await instanceUserService.loginUserService(email, password);
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await instanceUserService.getAllUsers();
    return res.status(200).json({ users });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

export { createUser, login, getAllUsers };
