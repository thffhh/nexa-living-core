import express from 'express';
import { initializeEngine } from './core';
import uploadRoutes from '../server/routes/upload';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', uploadRoutes);

initializeEngine();

app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

app.listen(PORT, () => {
  console.log(`Engine running on port ${PORT}`);
});