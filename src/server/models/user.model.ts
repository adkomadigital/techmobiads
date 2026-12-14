import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type Sequelize,
} from "sequelize";

export class AdminUser extends Model<
  InferAttributes<AdminUser>,
  InferCreationAttributes<AdminUser>
> {
  declare id: string;
  declare name: string;
  declare email: string;
  declare passwordHash: string;
  declare role: "admin";
}

export function initializeAdminUserModel(sequelize: Sequelize) {
  if (AdminUser.sequelize === sequelize) return;

  AdminUser.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(254),
        allowNull: false,
        unique: true,
      },
      passwordHash: {
        type: DataTypes.STRING(200),
        allowNull: false,
        field: "password_hash",
      },
      role: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "admin",
      },
    },
    {
      sequelize,
      tableName: "admin_users",
      timestamps: true,
    }
  );
}