const { EmailStrategy, SMSStrategy, InAppStrategy } = require('../strategies/NotificationStrategy');
const Database = require('../../config/database');

class BaseNotification {
    constructor(strategy, userId, orderId, type, message) {
        this.db = Database.getInstance();
        this.strategy = strategy;
        this.notification = {
            user_id: userId,
            order_id: orderId,
            type,
            message,
            status: 'pending'
        };
    }

    async send(user) {
        try {
            await this.beforeSend();
            await this.strategy.send(user, this.notification.message);
            await this.afterSend();
        } catch (error) {
            await this.onError(error);
        }
    }

    async beforeSend() {
        const result = await this.db.query(
            'INSERT INTO notifications (user_id, order_id, type, message, status) VALUES ($1, $2, $3, $4, $5) RETURNING id',
            [this.notification.user_id, this.notification.order_id, this.notification.type, this.notification.message, 'pending']
        );
        this.notification.id = result.rows[0].id;
    }

    async afterSend() {
        await this.db.query(
            'UPDATE notifications SET status = $1, sent_at = CURRENT_TIMESTAMP WHERE id = $2',
            ['sent', this.notification.id]
        );
    }

    async onError(error) {
        console.error('Notification send error:', error);
        if (this.notification.id) {
            await this.db.query(
                'UPDATE notifications SET status = $1 WHERE id = $2',
                ['failed', this.notification.id]
            );
        }
        throw error;
    }
}

class EmailNotification extends BaseNotification {
    constructor(userId, orderId, message) {
        super(new EmailStrategy(), userId, orderId, 'email', message);
    }
}

class SMSNotification extends BaseNotification {
    constructor(userId, orderId, message) {
        super(new SMSStrategy(), userId, orderId, 'sms', message);
    }
}

class InAppNotification extends BaseNotification {
    constructor(userId, orderId, message) {
        super(new InAppStrategy(), userId, orderId, 'in_app', message);
    }
}

class NotificationFactory {
    createNotification(type, userId, orderId, message) {
        switch (type) {
            case 'email':
                return new EmailNotification(userId, orderId, message);
            case 'sms':
                return new SMSNotification(userId, orderId, message);
            case 'in_app':
                return new InAppNotification(userId, orderId, message);
            default:
                throw new Error(`Unknown notification type: ${type}`);
        }
    }
}

module.exports = { NotificationFactory };
