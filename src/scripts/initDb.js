const Database = require('../config/database');
const dotenv = require('dotenv');

dotenv.config();

async function initializeDatabase() {
    const db = Database.getInstance();

    try {
        console.log('Starting database initialization...');

        // Test connection
        await db.query('SELECT NOW()');
        console.log('✓ Database connection successful');

        console.log('Creating tables...');

        await db.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                phone VARCHAR(20),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✓ Users table created');

        await db.query(`
            CREATE TABLE IF NOT EXISTS orders (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                order_number VARCHAR(50) UNIQUE NOT NULL,
                status VARCHAR(50) NOT NULL,
                total_amount DECIMAL(10, 2) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✓ Orders table created');

        await db.query(`
            CREATE TABLE IF NOT EXISTS notifications (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
                type VARCHAR(50) NOT NULL,
                message TEXT NOT NULL,
                status VARCHAR(50) DEFAULT 'pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                sent_at TIMESTAMP
            )
        `);
        console.log('✓ Notifications table created');

        console.log('Creating indexes...');
        await db.query('CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id)');
        await db.query('CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status)');
        await db.query('CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id)');
        await db.query('CREATE INDEX IF NOT EXISTS idx_notifications_status ON notifications(status)');
        console.log('✓ Indexes created');

        console.log('Inserting sample data...');
        
        await db.query(`
            INSERT INTO users (name, email, phone) VALUES
                ('John Doe', 'john@example.com', '+1234567890'),
                ('Jane Smith', 'jane@example.com', '+1234567891'),
                ('Bob Wilson', 'bob@example.com', '+1234567892')
            ON CONFLICT (email) DO NOTHING
        `);
        console.log('✓ Sample users inserted');

        console.log('\n✅ Database initialization completed successfully!\n');

        await db.close();
    } catch (error) {
        console.error('❌ Database initialization failed:', error);
        process.exit(1);
    }
}

initializeDatabase();
