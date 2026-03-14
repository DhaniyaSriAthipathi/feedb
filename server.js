const express = require('express');
const cors = require('cors');
const evaluationRouter = require('./routes/evaluation');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api', evaluationRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'AgentCity Feedback Agent' });
});

app.listen(PORT, () => {
  console.log(`🤖 Feedback Agent running on port ${PORT}`);
});
