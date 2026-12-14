import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type Sequelize,
} from "sequelize";

export class ContactLead extends Model<
  InferAttributes<ContactLead>,
  InferCreationAttributes<ContactLead>
> {
  declare id: string;
  declare createdAt: string;
  declare name: string;
  declare email: string;
  declare company: string;
  declare phone: string;
  declare interest: string;
  declare message: string;
}

export function initializeContactLeadModel(sequelize: Sequelize) {
  if (ContactLead.sequelize === sequelize) return;

  ContactLead.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: "created_at",
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(254),
        allowNull: false,
      },
      company: {
        type: DataTypes.STRING(150),
        allowNull: false,
        defaultValue: "",
      },
      phone: {
        type: DataTypes.STRING(50),
        allowNull: false,
        defaultValue: "",
      },
      interest: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      message: {
        type: DataTypes.STRING(3000),
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "contact_leads",
      timestamps: false,
      indexes: [
        { fields: ["created_at"] },
        { fields: ["email"] },
      ],
    }
  );
}