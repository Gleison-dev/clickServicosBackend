import { ServiceEntity } from "../entities/service.entity.js";
import { SUCESS, ERRORS } from "../shared/messages.js";
import { Op } from "sequelize";

class ServiceClass {
  async createService(userId, title, description, category, price) {
    const verifyServiceExists = await ServiceEntity.findOne({
      where: {
        userId,
        title,
      },
    });
    if (verifyServiceExists) {
      const error = new Error(`Serviço ${ERRORS.ALREADY_EXISTS}`);
      error.status = 409;
      throw error;
    }
    const createService = await ServiceEntity.create({
      userId,
      title,
      description,
      category,
      price,
    });
    return `Serviço ${SUCESS.CREATE}`;
  }

  async getAllServices() {
    const services = await ServiceEntity.findAll();
    return services;
  }

  async getServiceByTitle(title) {
    const services = await ServiceEntity.findAll({
      where: {
        title: { [Op.iLike]: `%${title.trim()}%` },
      },
      order: [["title", "ASC"]],
    });
    if (services.length === 0) {
      const error = new Error(`Serviço ${ERRORS.NOT_FOUND}`);
      error.status = 404;
      throw error;
    }
    return services;
  }

  async updateService(userId, id, data) {
    const service = await ServiceEntity.findByPk(id);
    if (!service) {
      const error = new Error(`Serviço ${ERRORS.NOT_FOUND}`);
      error.status = 409;
      throw error;
    }
    if (service.userId !== userId) {
      const error = new Error(`Você não pode editar esse serviço.`);
      error.status = 409;
      throw error;
    }
    await service.update(data);
    return `Serviço ${SUCESS.UPDATE}`;
  }

  async deleteService(userId, id) {
    const service = await ServiceEntity.findByPk(id);
    if (!service) {
      const error = new Error(`Serviço ${ERRORS.NOT_FOUND}`);
      error.status = 409;
      throw error;
    }
    if (service.userId !== userId) {
      const error = new Error(`Você não pode editar esse serviço.`);
      error.status = 409;
      throw error;
    }
    const delService = await ServiceEntity.destroy({
      where: {
        id,
      },
    });
    return `Serviço ${SUCESS.DELETE}`;
  }
}

export { ServiceClass };
