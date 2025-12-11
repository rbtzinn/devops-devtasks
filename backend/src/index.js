const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

const { initDb } = require('./db');
const tasksRouter = require('./routes/tasks');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middlewares básicos
app.use(cors());
app.use(bodyParser.json());

// Rota raiz só para teste rápido
app.get('/', (req, res) => {
  res.json({ message: 'API DevTasks está no ar 🚀' });
});

// Rotas de tasks (prefixo /api/tasks)
app.use('/api/tasks', tasksRouter);

// Inicializa DB e depois sobe o servidor
initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`✅ Servidor rodando na porta ${port}`);
    });
  })
  .catch((err) => {
    console.error('Erro ao inicializar o banco de dados:', err);
    process.exit(1);
  });
