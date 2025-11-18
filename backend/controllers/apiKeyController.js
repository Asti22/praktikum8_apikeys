const db = require('../config/db');


exports.listApiKeys = (req, res) => {
db.query('SELECT a.id, a.api_key, a.user_id, a.created_at, a.updated_at, a.out_of_date FROM api_keys a', (err, rows) => {
if (err) return res.status(500).json({ message: 'Server error' });
const now = new Date();
const mapped = rows.map(r => {
const out = r.out_of_date ? new Date(r.out_of_date) : null;
const status = out && out > now ? 'active' : 'inactive';
return { ...r, status };
});
res.json(mapped);
});
};


exports.deleteApiKey = (req, res) => {
const id = req.params.id;
db.query('DELETE FROM api_keys WHERE id = ?', [id], (err) => {
if (err) return res.status(500).json({ message: 'Server error' });
res.json({ message: 'API key deleted' });
});
};