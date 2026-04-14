import express from 'express';
import healthRoutes from './features/health/routes';
import userRoutes from './features/users/routes';
import productRoutes from './features/products/routes';

const app = express();

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

app.use('/api', healthRoutes);
app.use('/api', userRoutes);
app.use('/api', productRoutes);

export default app;
