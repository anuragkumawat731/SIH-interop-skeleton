// notification-service
// Responsibility: when master-data-service updates a record, tell every
// subscribed mock portal so they don't hold stale data.
// TODO: replace this in-memory pub/sub with Redis pub/sub (or similar) if
// the demo needs to run across separate processes/containers.

const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 4003;

const subscribers = []; // list of callback URLs, for the real version

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'notification-service' });
});

app.post('/subscribe', (req, res) => {
  const { callbackUrl } = req.body;
  subscribers.push(callbackUrl);
  res.json({ subscribed: true, total: subscribers.length });
});

app.post('/publish', (req, res) => {
  const event = req.body;
  console.log('Event published:', event);
  // TODO: actually fan this out to each subscriber's callbackUrl
  res.json({ published: true, subscriberCount: subscribers.length });
});

app.listen(PORT, () => {
  console.log(`notification-service listening on port ${PORT}`);
});
