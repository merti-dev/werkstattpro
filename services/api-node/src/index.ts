const express = require('express');
const app = express();
const port = 3000;

app.get('/health', (req, res) => {
  res.send('Health check passed!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});