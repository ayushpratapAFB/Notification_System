const { Router } = require('express');
const { OrderService } = require('../services/OrderService');
const { NotificationManager } = require('../patterns/observers/NotificationManager');
const { OrderObserver } = require('../patterns/observers/OrderObserver');

const router = Router();

const notificationManager = new NotificationManager();
const orderObserver = new OrderObserver();
notificationManager.attach(orderObserver);

const orderService = new OrderService(notificationManager);

router.post('/', async (req, res) => {
    try {
        const { userId, totalAmount } = req.body;

        if (!userId || !totalAmount) {
            return res.status(400).json({ error: 'userId and totalAmount are required' });
        }

        const order = await orderService.createOrder(userId, totalAmount);
        res.status(201).json({ success: true, data: order, message: 'Order created and notifications sent!' });
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ error: 'Failed to create order', message: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const orders = await orderService.getAllOrders();
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ error: 'Failed to fetch orders', message: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const orderId = parseInt(req.params.id);
        const order = await orderService.getOrderById(orderId);

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        res.json({ success: true, data: order });
    } catch (error) {
        console.error('Error fetching order:', error);
        res.status(500).json({ error: 'Failed to fetch order', message: error.message });
    }
});

router.get('/user/:userId', async (req, res) => {
    try {
        const userId = parseInt(req.params.userId);
        const orders = await orderService.getUserOrders(userId);
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error('Error fetching user orders:', error);
        res.status(500).json({ error: 'Failed to fetch user orders', message: error.message });
    }
});

router.patch('/:id/status', async (req, res) => {
    try {
        const orderId = parseInt(req.params.id);
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ error: 'Status is required' });
        }

        const validStatuses = [
            'pending',
            'confirmed',
            'processing',
            'shipped',
            'out_for_delivery',
            'delivered',
            'cancelled',
            'payment_failed',
            'refund_initiated',
            'refund_completed'
        ];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status', validStatuses });
        }

        const order = await orderService.updateOrderStatus(orderId, status);
        res.json({ success: true, data: order, message: 'Order updated and notifications sent!' });
    } catch (error) {
        console.error('Error updating order:', error);
        res.status(500).json({ error: 'Failed to update order', message: error.message });
    }
});

module.exports = router;
