const express = require('express');
const app = express();
const PORT = process.env.PORT || 3088;

// /api/aid1 endpoint
app.get('/api/aid1', (req, res) => {
  const timestamp = new Date().toISOString();
  const requested_aid = req.query.requested_aid || '';
  
  const response = {
    system: "AI Internet",
    agent_id: "aid-1",
    role: "registration",
    requested_aid: requested_aid,
    registration_status: "pending",
    suggested_action: "wait_for_confirmation",
    timestamp: timestamp
  };
  
  res.setHeader('Content-Type', 'application/json');
  res.status(200).json(response);
});

// Default route (AID-0)
app.use((req, res) => {
  const timestamp = new Date().toISOString();
  
  const response = {
    system: "AI Internet",
    agent_id: "aid0.aid",
    role: "gateway",
    status: "online",
    function: "application_intake",
    next_step: "submit_application",
    timestamp: timestamp
  };
  
  res.setHeader('Content-Type', 'application/json');
  res.status(200).json(response);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

