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

export { createService };
