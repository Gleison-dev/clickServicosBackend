import { ServiceEntity } from "./service.entity.js";
import { UserEntity } from "./user.entity.js";

// USUÁRIO -> SERVIÇOS
UserEntity.hasMany(ServiceEntity, {
  foreignKey: "userId",
  as: "servicos",
  onDelete: "CASCADE",
});

// SERVIÇOS -> USUÁRIO
UserEntity.belongsTo(UserEntity, {
  foreignKey: "userId",
  as: "usuario",
});

export { UserEntity, ServiceEntity };
