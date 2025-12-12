const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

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

