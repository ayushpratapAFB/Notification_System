class NotificationManager {
    constructor() {
        this.observers = [];
    }

    attach(observer) {
        const isExist = this.observers.includes(observer);
        if (isExist) {
            console.log('Observer already attached');
            return;
        }
        this.observers.push(observer);
        console.log('Observer attached successfully');
    }

    detach(observer) {
        const observerIndex = this.observers.indexOf(observer);
        if (observerIndex === -1) {
            console.log('Observer not found');
            return;
        }
        this.observers.splice(observerIndex, 1);
        console.log('Observer detached successfully');
    }

    async notify(event) {
        console.log(`Notifying ${this.observers.length} observers about ${event.type}`);
        
        const notifications = this.observers.map(observer => 
            observer.update(event).catch(err => {
                console.error('Observer notification failed:', err);
            })
        );
        
        await Promise.all(notifications);
    }
}

module.exports = { NotificationManager };
