const db = require('../config/db');
if (!email) return res.status(400).json({ message: 'Email required' });
// Create user + api key (public endpoint)
exports.createUserWithApiKey = (req, res) => {
const { firstname, lastname, email } = req.body;
if (!email) return res.status(400).json({ message: 'Email required' });

// 1. insert user (if exists, return existing user)
db.query('SELECT * FROM users WHERE email = ?', [email], (err, rows) => {
if (err) return res.status(500).json({ message: 'Server error' });


if (rows.length > 0) {
// user exists -> still create api key for existing user
const user = rows[0];
createApiForUser(user.id, firstname || user.firstname, lastname || user.lastname, res);
} else {
db.query('INSERT INTO users (firstname, lastname, email) VALUES (?, ?, ?)', [firstname || null, lastname || null, email], (err, result) => {
if (err) return res.status(500).json({ message: 'Gagal membuat user' });
const userId = result.insertId;
createApiForUser(userId, firstname, lastname, res);
});
}
});
};


function createApiForUser(userId, firstname, lastname, res) {
const apiKey = generateApiKey();
const now = new Date();
const out = new Date(now);
out.setDate(out.getDate() + 14); // expire 14 days


const status = out > new Date() ? 'active' : 'inactive';


db.query(
'INSERT INTO api_keys (user_id, api_key, out_of_date, status) VALUES (?, ?, ?, ?)',
[userId, apiKey, out.toISOString().slice(0, 19).replace('T', ' '), status],
(err, result) => {
if (err) return res.status(500).json({ message: 'Gagal menyimpan API key' });


// fetch created api + user info
db.query('SELECT id, firstname, lastname, email, created_at, updated_at FROM users WHERE id = ?', [userId], (err, urows) => {
if (err) return res.status(500).json({ message: 'Server error' });
const user = urows[0];


db.query('SELECT id, api_key, created_at, updated_at, out_of_date, status FROM api_keys WHERE id = ?', [result.insertId], (err, arows) => {
if (err) return res.status(500).json({ message: 'Server error' });


res.status(201).json({ user, api_key: arows[0] });
});
});
}
);
}


// optional: list users (admin)
exports.listUsers = (req, res) => {
db.query('SELECT id, firstname, lastname, email, created_at, updated_at FROM users', (err, rows) => {
if (err) return res.status(500).json({ message: 'Server error' });
res.json(rows);
});
};


exports.deleteUser = (req, res) => {
const id = req.params.id;
db.query('DELETE FROM users WHERE id = ?', [id], (err) => {
if (err) return res.status(500).json({ message: 'Server error' });
res.json({ message: 'User deleted' });
});
};