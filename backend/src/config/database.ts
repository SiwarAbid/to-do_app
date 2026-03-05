import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

//  configure une connexion à une base de données MySQL avec Sequelize
const sequelize = new Sequelize({
  database: process.env.DATABASE_NAME || 'todo_app',
  username: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || '',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '3306'),
  dialect: 'mysql',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
});

export default sequelize;
