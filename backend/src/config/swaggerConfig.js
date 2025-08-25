import swaggerJSDoc from 'swagger-jsdoc';
import dotenv from 'dotenv';

dotenv.config();

const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'TV Show Management API',
      version: '1.0.0',
      description: 'API for managing a personal collection of TV shows, integrated with TVMaze.',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3001}`,
        description: 'Development server',
      },
    ],
  },
  // --- THIS IS THE IMPORTANT CHANGE ---
  // We tell Swagger to look for comments in BOTH the routes and controllers files.
  apis: ['./src/routes/*.js', './src/controllers/*.js'],
};

const swaggerDocs = swaggerJSDoc(swaggerOptions);

export default swaggerDocs;