class EmailStrategy {
    async send(user, message) {
        console.log(`📧 Sending EMAIL to ${user.email}: ${message}`);
        
        await this.simulateDelay(100);
        
        console.log(`✅ EMAIL sent successfully to ${user.email}`);
    }

    simulateDelay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

class SMSStrategy {
    async send(user, message) {
        if (!user.phone) {
            console.log('⚠️  No phone number available for SMS');
            return;
        }

        console.log(`📱 Sending SMS to ${user.phone}: ${message}`);
        
        await this.simulateDelay(150);
        
        console.log(`✅ SMS sent successfully to ${user.phone}`);
    }

    simulateDelay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

class InAppStrategy {
    async send(user, message) {
        console.log(`🔔 Sending IN-APP notification to user ${user.id}: ${message}`);
        
        await this.simulateDelay(50);
        
        console.log(`✅ IN-APP notification sent successfully to user ${user.id}`);
    }

    simulateDelay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

module.exports = { EmailStrategy, SMSStrategy, InAppStrategy };
