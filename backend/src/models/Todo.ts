import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Todo extends Model {
  public id!: string;
  public title!: string;
  public description?: string;
  public completed!: boolean;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Todo.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    completed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'todos',
    timestamps: true,
    underscored: true,
  }
);

export default Todo;
