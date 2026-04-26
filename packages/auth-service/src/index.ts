import 'dotenv/config'; // ← hoisted with imports, loads .env early

import express from 'express';
import authRoutes from './routes/auth.route.js';
import authLimiter from './middlewares/rateLimit.js';

const app = express();
app.use(express.json());
app.use('/api/auth', authLimiter, authRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Auth Service is running on port ${PORT}`);
});