const jwt = require('jsonwebtoken');
require('dotenv').config();


module.exports = function verifyAdmin(req, res, next) {
const header = req.headers.authorization;
if (!header) return res.status(401).json({ message: 'Token tidak tersedia' });


const token = header.split(' ')[1];
if (!token) return res.status(401).json({ message: 'Token salah format' });


jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
if (err) return res.status(403).json({ message: 'Token tidak valid / expired' });
req.admin = decoded;
next();
});
};