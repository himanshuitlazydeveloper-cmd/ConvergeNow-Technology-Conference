require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const ALLOWED_KEYS = [
  'attendance-demo',
  'student-performance',
  'public-health-demo',
  'education-survey'
];

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false
});

async function initDb() {
  if (!process.env.DATABASE_URL) return;
  await pool.query(`CREATE TABLE IF NOT EXISTS source_note (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    dataset_key TEXT NOT NULL,
    publisher_url TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );`);
}

function isValidHttpsUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:';
  } catch (e) {
    return false;
  }
}

app.post('/api/source-notes', async (req, res) => {
  const { dataset_key, publisher_url } = req.body || {};
  if (!dataset_key || typeof dataset_key !== 'string' || !dataset_key.trim()) {
    return res.status(400).json({ success: false, message: 'Dataset key is required.' });
  }
  const key = dataset_key.trim();
  if (!ALLOWED_KEYS.includes(key)) {
    return res.status(400).json({ success: false, message: 'Unknown dataset key.' });
  }
  if (!publisher_url || typeof publisher_url !== 'string' || !publisher_url.trim()) {
    return res.status(400).json({ success: false, message: 'Publisher URL is required.' });
  }
  const url = publisher_url.trim();
  if (!isValidHttpsUrl(url)) {
    return res.status(400).json({ success: false, message: 'Invalid URL. Only valid HTTPS publisher URLs are allowed.' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO source_note (dataset_key, publisher_url) VALUES ($1, $2) RETURNING id, dataset_key, publisher_url, created_at',
      [key, url]
    );
    const record = result.rows[0];
    return res.status(201).json({
      success: true,
      message: 'Dataset source citation saved successfully.',
      record: { id: record.id, dataset_key: record.dataset_key, publisher_url: record.publisher_url }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Database error. Please try again.' });
  }
});

app.get('/api/source-notes', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, dataset_key, publisher_url, created_at FROM source_note ORDER BY created_at DESC LIMIT 50');
    return res.json({ success: true, records: result.rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Database error.' });
  }
});

app.get('/api/metrics', async (req, res) => {
  try {
    const totalRes = await pool.query('SELECT COUNT(*)::int AS total FROM source_note');
    const distinctRes = await pool.query('SELECT COUNT(DISTINCT publisher_url)::int AS distinct_urls FROM source_note');
    const perDatasetRes = await pool.query('SELECT dataset_key, COUNT(*)::int AS count FROM source_note GROUP BY dataset_key ORDER BY count DESC');
    return res.json({
      success: true,
      total: totalRes.rows[0].total,
      distinctUrls: distinctRes.rows[0].distinct_urls,
      perDataset: perDatasetRes.rows
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Database error.' });
  }
});

// Vercel serverless handler
module.exports = app;

if (require.main === module) {
  initDb().then(() => {
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log('Server running on port ' + port));
  }).catch(err => { console.error(err); process.exit(1); });
}

// Initialize db on cold start for serverless
initDb().catch(err => console.error('DB init error', err));
