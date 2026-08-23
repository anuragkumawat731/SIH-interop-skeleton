// audit-service
// Responsibility: append-only log of data access across the interoperability
// layer. TODO: back this with a real database and expose it on the
// citizen-dashboard as a "who viewed my data" screen.

const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 4004;

const auditLog = []; // TEMP in-memory log

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'audit-service' });
});

app.post('/log', (req, res) => {
  const entry = { ...req.body, timestamp: new Date().toISOString() };
  auditLog.push(entry);
  res.status(201).json(entry);
});

app.get('/log', (req, res) => {
  res.json(auditLog);
});

app.listen(PORT, () => {
  console.log(`audit-service listening on port ${PORT}`);
});
