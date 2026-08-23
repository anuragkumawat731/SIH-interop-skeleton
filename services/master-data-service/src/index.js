// master-data-service
// Responsibility: one canonical citizen record that every mock portal reads from.
// TODO: swap the in-memory store below for a real database (Postgres/Mongo).

const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 4002;

// TEMP in-memory store, keyed by citizenId
const citizenRecords = {};

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'master-data-service' });
});

app.get('/citizens/:id', (req, res) => {
  const record = citizenRecords[req.params.id];
  if (!record) return res.status(404).json({ error: 'not found' });
  res.json(record);
});

app.put('/citizens/:id', (req, res) => {
  citizenRecords[req.params.id] = { ...citizenRecords[req.params.id], ...req.body };
  // TODO: after saving, publish an update event via notification-service
  res.json(citizenRecords[req.params.id]);
});

app.listen(PORT, () => {
  console.log(`master-data-service listening on port ${PORT}`);
});
