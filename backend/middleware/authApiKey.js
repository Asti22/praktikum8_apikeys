const db = require('../config/db');


module.exports = function authApiKey(req, res, next) {
const key = req.headers['x-api-key'];
if (!key) return res.status(401).json({ message: 'x-api-key header required' });


db.query('SELECT * FROM api_keys WHERE api_key = ?', [key], (err, rows) => {
if (err) return res.status(500).json({ message: 'Server error' });
if (rows.length === 0) return res.status(403).json({ message: 'Invalid API key' });


const ak = rows[0];
const now = new Date();
const out = new Date(ak.out_of_date);
if (!ak.out_of_date || out <= now || ak.status !== 'active') {
return res.status(403).json({ message: 'API key expired or inactive' });
}


req.api_user_id = ak.user_id;
next();
});
};