import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import router from './router/router.js';
import dbconnect from './config/db.js';

const app = express();
const PORT = process.env.PORT || 9000;

const allowedOrigins = (process.env.FRONTEND_URL || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        const normalizedOrigin = origin.replace(/\/$/, '');
        if (allowedOrigins.length === 0 || allowedOrigins.includes(normalizedOrigin)) {
            return callback(null, true);
        }
        return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
}));

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Zentora API is running',
    });
});

app.use(router);

const startServer = async () => {
    await dbconnect();
    app.listen(PORT, () => {
        console.log(`server is working ${PORT}`);
    });
};

startServer();

export default app;
