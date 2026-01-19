const { NotificationFactory } = require('../factories/NotificationFactory');
const Database = require('../../config/database');

class OrderObserver {
    constructor() {
        this.db = Database.getInstance();
        this.notificationFactory = new NotificationFactory();
    }

    async update(event) {
        console.log(`OrderObserver received event: ${event.type}`);

        try {
            const userResult = await this.db.query(
                'SELECT * FROM users WHERE id = $1',
                [event.userId]
            );

            if (userResult.rows.length === 0) {
                console.error('User not found');
                return;
            }

            const user = userResult.rows[0];
            let message = this.generateMessage(event);

            const emailNotification = this.notificationFactory.createNotification(
                'email',
                event.userId,
                event.orderId,
                message
            );

            const smsNotification = this.notificationFactory.createNotification(
                'sms',
                event.userId,
                event.orderId,
                message
            );

            const inAppNotification = this.notificationFactory.createNotification(
                'in_app',
                event.userId,
                event.orderId,
                message
            );

            await Promise.all([
                emailNotification.send(user),
                smsNotification.send(user),
                inAppNotification.send(user)
            ]);

            console.log(`All notifications sent for order ${event.orderNumber}`);
        } catch (error) {
            console.error('Error in OrderObserver:', error);
            throw error;
        }
    }

    generateMessage(event) {
        const messages = {
            'ORDER_CREATED': `Your order ${event.orderNumber} has been created successfully! Total: $${event.totalAmount}`,
            'ORDER_CONFIRMED': `Payment confirmed! Your order ${event.orderNumber} for $${event.totalAmount} is confirmed and will be processed soon.`,
            'ORDER_PROCESSING': `Your order ${event.orderNumber} is being processed and prepared for shipment.`,
            'ORDER_SHIPPED': `Great news! Your order ${event.orderNumber} has been shipped and is on its way!`,
            'OUT_FOR_DELIVERY': `Your order ${event.orderNumber} is out for delivery! Expect it today.`,
            'ORDER_DELIVERED': `Your order ${event.orderNumber} has been delivered. Thank you for shopping with us!`,
            'ORDER_CANCELLED': `Your order ${event.orderNumber} has been cancelled. Amount of $${event.totalAmount} will be refunded.`,
            'PAYMENT_FAILED': `Payment failed for order ${event.orderNumber}. Please update your payment method to complete the order.`,
            'REFUND_INITIATED': `Refund initiated for order ${event.orderNumber}. Amount: $${event.totalAmount}. It may take 5-7 business days.`,
            'REFUND_COMPLETED': `Refund completed for order ${event.orderNumber}. $${event.totalAmount} has been credited to your account.`,
            'ORDER_UPDATED': `Your order ${event.orderNumber} has been updated. Status: ${event.status}`
        };

        return messages[event.type] || `Order ${event.orderNumber} status: ${event.status}`;
    }
}

module.exports = { OrderObserver };
