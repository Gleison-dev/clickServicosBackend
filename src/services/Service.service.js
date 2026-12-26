import { SUCESS, ERRORS } from "../shared/messages.js";
import { ServiceEntity } from "../entities/service.entity.js";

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
}

export { ServiceClass };
