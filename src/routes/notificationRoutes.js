const { Router } = require('express');
const { NotificationService } = require('../services/NotificationService');

const router = Router();
const notificationService = new NotificationService();

router.get('/', async (req, res) => {
    try {
        const notifications = await notificationService.getAllNotifications();
        res.json({ success: true, data: notifications });
    } catch (error) {
        console.error('Error fetching notifications:', error);
        res.status(500).json({ error: 'Failed to fetch notifications', message: error.message });
    }
});

router.get('/user/:userId', async (req, res) => {
    try {
        const userId = parseInt(req.params.userId);
        const notifications = await notificationService.getUserNotifications(userId);
        res.json({ success: true, data: notifications });
    } catch (error) {
        console.error('Error fetching user notifications:', error);
        res.status(500).json({ error: 'Failed to fetch user notifications', message: error.message });
    }
});

router.get('/order/:orderId', async (req, res) => {
    try {
        const orderId = parseInt(req.params.orderId);
        const notifications = await notificationService.getOrderNotifications(orderId);
        res.json({ success: true, data: notifications });
    } catch (error) {
        console.error('Error fetching order notifications:', error);
        res.status(500).json({ error: 'Failed to fetch order notifications', message: error.message });
    }
});

router.get('/stats', async (req, res) => {
    try {
        const stats = await notificationService.getNotificationStats();
        res.json({ success: true, data: stats });
    } catch (error) {
        console.error('Error fetching notification stats:', error);
        res.status(500).json({ error: 'Failed to fetch notification stats', message: error.message });
    }
});

module.exports = router;
