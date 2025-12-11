const express = require('express');
const router = express.Router();
const { pool } = require('../db');

// GET /api/tasks - lista todas as tarefas
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('Erro ao buscar tasks:', err);
    res.status(500).json({ error: 'Erro interno ao buscar tasks' });
  }
});

// POST /api/tasks - cria uma nova tarefa
router.post('/', async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'title é obrigatório' });
    }

    const result = await pool.query(
      'INSERT INTO tasks (title, description, status, created_at) VALUES ($1, $2, $3, NOW()) RETURNING *',
      [title, description || '', status || 'todo']
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Erro ao criar task:', err);
    res.status(500).json({ error: 'Erro interno ao criar task' });
  }
});

module.exports = router;
