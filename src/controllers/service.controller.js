import { ServiceClass } from "../services/Service.service.js";

const instanceServiceClass = new ServiceClass();

// CRIAR SERVIÇO
const createService = async (req, res) => {
  try {
    const userId = req.userId; // PEGANDO O ID DO USUÁRIO DA REQUISIÇÃO
    const { title, description, category, price } = req.body;
    const service = await instanceServiceClass.createService(
      userId,
      title,
      description,
      category,
      price,
    );
    return res.status(201).json({ service });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

const getAllServices = async (req, res) => {
  try {
    const services = await instanceServiceClass.getAllServices();
    return res.status(200).json({ services });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

const getServiceByTitle = async (req, res) => {
  try {
    const { title } = req.query;
    const service = await instanceServiceClass.getServiceByTitle(title);
    return res.status(200).json({ service });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

const updateService = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.query;
    const { ...data } = req.body;
    const service = await instanceServiceClass.updateService(userId, id, data);
    return res.status(200).json({ service });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

const deleteService = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.query;
    const service = await instanceServiceClass.updateService(userId, id);
    return res.status(200).json({ service });
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message });
  }
};

export {
  createService,
  getAllServices,
  getServiceByTitle,
  updateService,
  deleteService,
};
