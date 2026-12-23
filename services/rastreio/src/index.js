const express = require('express');

const app = express();
const PORTA = process.env.RASTREIO_PORTA || 4000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ estado: 'ok', servico: 'rastreio' });
});

app.listen(PORTA, () => {
  console.log(`Serviço de Rastreio a escutar na porta ${PORTA}`);
});
