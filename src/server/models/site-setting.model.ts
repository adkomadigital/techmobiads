import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type Sequelize,
} from "sequelize";

export class SiteSetting extends Model<
  InferAttributes<SiteSetting>,
  InferCreationAttributes<SiteSetting>
> {
  declare key: string;
  declare value: string;
}

export function initializeSiteSettingModel(sequelize: Sequelize) {
  if (SiteSetting.sequelize === sequelize) return;

  SiteSetting.init(
    {
      key: {
        type: DataTypes.STRING(64),
        primaryKey: true,
        allowNull: false,
      },
      value: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "site_settings",
      timestamps: false,
    }
  );
}
