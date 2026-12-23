const express = require('express');

const app = express();
const PORTA = process.env.API_PORTA || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ estado: 'ok', servico: 'api' });
});

app.listen(PORTA, () => {
  console.log(`API principal a escutar na porta ${PORTA}`);
});
