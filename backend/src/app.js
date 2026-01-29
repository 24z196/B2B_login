const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.use(authRoutes);
app.use(adminRoutes);

app.use((req, res) => {
  return res.status(404).json({ message: 'Resource not found' });
});

app.use((err, req, res, _next) => {
  console.error('[app] Unhandled error', err);
  const status = err.status || 500;
  const message = err.message || 'Internal server error';
  return res.status(status).json({ message });
});

module.exports = app;
