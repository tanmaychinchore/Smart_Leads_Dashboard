import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import 'express-async-errors';
import authRoutes from './routes/authRoutes';
import leadsRoutes from './routes/leadsRoutes';
import { errorHandler } from './middleware/errorHandler';
import { IApiResponse } from './interfaces/index';

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.get('/health', (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date(),
  } as IApiResponse);
});

app.use('/api/auth', authRoutes);
app.use('/api/leads', leadsRoutes);

app.all('*', (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.path} not found`,
  } as IApiResponse);
});

app.use(errorHandler);

export default app;
