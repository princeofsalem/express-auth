const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../../../models/User');
const { validationResult } = require('express-validator');

const authController = {
    register: async (req, res) => {
        try{
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { username, email, password } = req.body;
            //Hash password
            const hashedPassword = await bcrypt.hash(password, 10);
            await User.create({ username, email, password: hashedPassword });
            res.status(201).json({ message: 'User registered successfully' });
        } catch(error) {
            console.error(error);
            res.status(500).json({ message: "Registration failed"});
        }
    },
    login: async (req, res) => {
        try{
            const errors = validationResult(req);

            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            const { email, password } = req.body;
            const [rows] = await User.findByEmail(email);
            if (rows.length === 0) {
                return res.status(400).json({ message: 'Invalid email or password' });
            }   

            const user = rows[0];
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return res.status(400).json({ message: 'Invalid email or password' });
            }

            const token = jwt.sign({ 
                id: user.id, email: user.email 
            }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.json({ token });
        } catch(error) {
            console.error(error);
            res.status(500).json({ message: "Login failed"});
        }
    },
};

module.exports = authController;