const Database = require('../config/database');

class UserService {
    constructor() {
        this.db = Database.getInstance();
    }

    async createUser(name, email, phone) {
        const result = await this.db.query(
            'INSERT INTO users (name, email, phone) VALUES ($1, $2, $3) RETURNING *',
            [name, email, phone]
        );

        return result.rows[0];
    }

    async getUserById(userId) {
        const result = await this.db.query(
            'SELECT * FROM users WHERE id = $1',
            [userId]
        );

        return result.rows[0] || null;
    }

    async getUserByEmail(email) {
        const result = await this.db.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );

        return result.rows[0] || null;
    }

    async getAllUsers() {
        const result = await this.db.query(
            'SELECT * FROM users ORDER BY created_at DESC'
        );

        return result.rows;
    }

    async updateUser(userId, updates) {
        const fields = [];
        const values = [];
        let paramCount = 1;

        if (updates.name !== undefined) {
            fields.push(`name = $${paramCount++}`);
            values.push(updates.name);
        }
        if (updates.email !== undefined) {
            fields.push(`email = $${paramCount++}`);
            values.push(updates.email);
        }
        if (updates.phone !== undefined) {
            fields.push(`phone = $${paramCount++}`);
            values.push(updates.phone);
        }

        values.push(userId);

        const result = await this.db.query(
            `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
            values
        );

        if (result.rows.length === 0) {
            throw new Error('User not found');
        }

        return result.rows[0];
    }
}

module.exports = { UserService };
