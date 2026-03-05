import express, { Application } from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import dotenv from 'dotenv';
import sequelize from './config/database';
import typeDefs from './graphql/typeDefs';
import resolvers from './graphql/resolvers';

dotenv.config();

const PORT = process.env.PORT || 4000;

async function startServer() {
  const app: Application = express();

  // Middleware
  app.use(cors({
    origin: ['http://localhost:3000', 'http://192.168.0.103:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));
  app.use(express.json());

  // Create Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  // Start Apollo Server
  await server.start();

  // Apply Apollo middleware
  app.use('/graphql', expressMiddleware(server));

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
  });

  // Database synchronization
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    
    await sequelize.sync();
    console.log('Database synchronized.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }

  // Start Express server
  app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
    console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
