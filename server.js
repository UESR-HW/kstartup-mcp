import express from 'express';
import fetch from 'node-fetch';
import SSE from 'express-sse';

const app = express();
const sse = new SSE();

// SSE endpoint for ChatGPT MCP
app.get('/sse', (req, res) => {
  sse.init(req, res);
});

// Endpoint to fetch K-Startup business information
app.get('/events', async (req, res) => {
  try {
    const response = await fetch('https://nidview.k-startup.go.kr/view/public/kisedKstartupService/businessInformation');
    const data = await response.text();
    res.setHeader('Content-Type', 'application/json');
    res.send(data);
  } catch (err) {
    res.status(500).send({ error: 'Failed to fetch data' });
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`MCP server running on port ${PORT}`);
});
