import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import showRoutes from './routes/showRoutes.js'; // Use showRoutes
import swaggerUi from 'swagger-ui-express';
import swaggerDocs from './config/swaggerConfig.js';

dotenv.config();
connectDB();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

// API Documentation Route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// API Routes
app.use('/shows', showRoutes); // Use /show

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`API documentation available at http://localhost:${port}/api-docs`);
});

export default app; // Export for testing purposes