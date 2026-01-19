const Database = require('../config/database');

class NotificationService {
    constructor() {
        this.db = Database.getInstance();
    }

    async getUserNotifications(userId) {
        const result = await this.db.query(
            'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC',
            [userId]
        );

        return result.rows;
    }

    async getOrderNotifications(orderId) {
        const result = await this.db.query(
            'SELECT * FROM notifications WHERE order_id = $1 ORDER BY created_at DESC',
            [orderId]
        );

        return result.rows;
    }

    async getAllNotifications() {
        const result = await this.db.query(
            'SELECT * FROM notifications ORDER BY created_at DESC LIMIT 100'
        );

        return result.rows;
    }

    async getNotificationStats() {
        const result = await this.db.query(`
            SELECT 
                type,
                status,
                COUNT(*) as count
            FROM notifications
            GROUP BY type, status
            ORDER BY type, status
        `);

        return result.rows;
    }
}

module.exports = { NotificationService };
