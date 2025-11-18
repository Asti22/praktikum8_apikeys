const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// REGISTER ADMIN
exports.register = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({ message: 'Email & password required' });

    bcrypt.hash(password, 10, (err, hash) => {
        if (err) return res.status(500).json({ message: 'Hash error' });

        db.query(
            'INSERT INTO admin (email, password) VALUES (?, ?)',
            [email, hash],
            (err, result) => {
                if (err)
                    return res.status(400).json({ message: 'Email sudah terdaftar' });

                res.status(201).json({
                    message: 'Admin registered',
                    id: result.insertId,
                });
            }
        );
    });
};

// LOGIN ADMIN
exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({ message: 'Email & password required' });

    db.query('SELECT * FROM admin WHERE email = ?', [email], (err, rows) => {
        if (err) return res.status(500).json({ message: 'Server error' });
        if (rows.length === 0)
            return res.status(400).json({ message: 'Admin not found' });

        const admin = rows[0];

        bcrypt.compare(password, admin.password, (err, match) => {
            if (err) return res.status(500).json({ message: 'Server error' });
            if (!match)
                return res.status(401).json({ message: 'Password incorrect' });

            const token = jwt.sign(
                { id: admin.id, email: admin.email },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES || '8h' }
            );

            res.json({ message: 'Login success', token });
        });
    });
};

// GET ALL USERS
exports.getAllUsers = (req, res) => {
    db.query('SELECT id, name, email FROM users', (err, rows) => {
        if (err) return res.status(500).json({ message: 'DB error' });

        res.json({
            message: 'Users fetched successfully',
            data: rows,
        });
    });
};

// GET ALL API KEYS
exports.getAllApiKeys = (req, res) => {
    db.query('SELECT id, user_id, api_key, created_at FROM api_keys', (err, rows) => {
        if (err) return res.status(500).json({ message: 'DB error' });

        res.json({
            message: 'API Keys fetched successfully',
            data: rows,
        });
    });
};
