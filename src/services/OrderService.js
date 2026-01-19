const Database = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class OrderService {
    constructor(notificationManager) {
        this.db = Database.getInstance();
        this.notificationManager = notificationManager;
    }

    async createOrder(userId, totalAmount) {
        const orderNumber = `ORD-${uuidv4().substring(0, 8).toUpperCase()}`;
        
        const result = await this.db.query(
            'INSERT INTO orders (user_id, order_number, status, total_amount) VALUES ($1, $2, $3, $4) RETURNING *',
            [userId, orderNumber, 'pending', totalAmount]
        );

        const order = result.rows[0];

        const event = {
            type: 'ORDER_CREATED',
            orderId: order.id,
            userId: order.user_id,
            orderNumber: order.order_number,
            status: order.status,
            totalAmount: parseFloat(order.total_amount),
            timestamp: new Date()
        };

        await this.notificationManager.notify(event);

        return order;
    }

    async updateOrderStatus(orderId, status) {
        const result = await this.db.query(
            'UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
            [status, orderId]
        );

        if (result.rows.length === 0) {
            throw new Error('Order not found');
        }

        const order = result.rows[0];

        const eventTypeMap = {
            'confirmed': 'ORDER_CONFIRMED',
            'processing': 'ORDER_PROCESSING',
            'shipped': 'ORDER_SHIPPED',
            'out_for_delivery': 'OUT_FOR_DELIVERY',
            'delivered': 'ORDER_DELIVERED',
            'cancelled': 'ORDER_CANCELLED',
            'payment_failed': 'PAYMENT_FAILED',
            'refund_initiated': 'REFUND_INITIATED',
            'refund_completed': 'REFUND_COMPLETED'
        };

        const eventType = eventTypeMap[status] || 'ORDER_UPDATED';

        const event = {
            type: eventType,
            orderId: order.id,
            userId: order.user_id,
            orderNumber: order.order_number,
            status: order.status,
            totalAmount: parseFloat(order.total_amount),
            timestamp: new Date()
        };

        await this.notificationManager.notify(event);

        return order;
    }

    async getOrderById(orderId) {
        const result = await this.db.query(
            'SELECT * FROM orders WHERE id = $1',
            [orderId]
        );

        return result.rows[0] || null;
    }

    async getUserOrders(userId) {
        const result = await this.db.query(
            'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
            [userId]
        );

        return result.rows;
    }

    async getAllOrders() {
        const result = await this.db.query(
            'SELECT * FROM orders ORDER BY created_at DESC'
        );

        return result.rows;
    }
}

module.exports = { OrderService };
