const db = require('../config/database');

const User = {
    create: async (user) => {
        return db.promise().execute(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [user.username, user.email, user.password]
        );
    },findByEmail: async (email) => {
        return db.promise().query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        )
    },
};module.exports = User;
