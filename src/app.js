const express = require('express');
const dotenv = require('dotenv');
const Database = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

app.get('/', (req, res) => {
    res.json({
        message: 'E-commerce Notification System API',
        status: 'running',
        timestamp: new Date().toISOString(),
        endpoints: {
            users: '/api/users',
            orders: '/api/orders',
            notifications: '/api/notifications'
        }
    });
});

app.get('/health', async (req, res) => {
    try {
        const db = Database.getInstance();
        await db.query('SELECT 1');
        res.json({ status: 'healthy', database: 'connected' });
    } catch (error) {
        res.status(500).json({ status: 'unhealthy', database: 'disconnected' });
    }
});

app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/notifications', notificationRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error', message: err.message });
});

const server = app.listen(PORT, () => {
    console.log(` 
        E-commerce Notification System 
        Server running on port ${PORT}
    `);
});

process.on('SIGTERM', async () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(async () => {
        console.log('HTTP server closed');
        const db = Database.getInstance();
        await db.close();
        process.exit(0);
    });
});

module.exports = app;
