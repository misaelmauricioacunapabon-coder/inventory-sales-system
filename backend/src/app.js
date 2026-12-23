import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { uploadsDir } from './config/uploads.js';
import { productRouter } from './routes/product.routes.js';
import { warehouseRouter } from './routes/warehouse.routes.js';
import { healthRouter } from './routes/health.routes.js';
import { notFound, errorHandler } from './middlewares/errors.js';

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json({ limit: '100kb' }));

// Permite que Angular (otro puerto) muestre las fotos
app.use('/uploads', helmet.crossOriginResourcePolicy({ policy: 'cross-origin' }),
  express.static(uploadsDir));

app.use('/api/health', healthRouter);
app.use('/api/products', productRouter);
app.use('/api/warehouses', warehouseRouter);

app.use(notFound);
app.use(errorHandler);
