import express from 'express';
import cors from "cors";
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import qrRoutes from './routes/qrRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/qr', qrRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;