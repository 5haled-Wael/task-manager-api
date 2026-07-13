import express from 'express';
import cors from 'cors';
import tasks from './routes/tasks.js';
import { connectDB } from './db/connect.js';
import notFound from './middleware/not-found.js';
import errorHandlerMiddleware from './middleware/error-handler.js';
import dotenv from 'dotenv';

dotenv.config();
const app = express();

const port = process.env.PORT || 3000;

app.use(cors());

// Middleware
app.use(express.json());

// Routes
app.use('/api/v1/tasks', tasks);
app.use(notFound);
app.use(errorHandlerMiddleware);

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URL);
    app.listen(port, () => console.log(`Server listening to port ${port}`));
  } catch (error) {
    console.log(error);
  }
};

start();
