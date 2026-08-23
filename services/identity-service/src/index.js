// identity-service
// Responsibility: single login for a citizen, trusted by every mock portal.
// TODO: replace the in-memory demo user with a real citizen record lookup
// against master-data-service once that's built.

const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 4001;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'identity-service' });
});

// TODO: replace with real credential check
app.post('/login', (req, res) => {
  const { citizenId } = req.body;
  if (!citizenId) {
    return res.status(400).json({ error: 'citizenId is required' });
  }
  const token = jwt.sign({ citizenId }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

app.listen(PORT, () => {
  console.log(`identity-service listening on port ${PORT}`);
});
