console.log('app.js se está ejecutando');

const express = require('express');
const helloRoutes = require('./routes/helloController');

const app = express();
const PORT = 3000;

app.use(express.json()); 

app.use('/hello', helloRoutes);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
