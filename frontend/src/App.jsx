import React, { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('todo');

  async function fetchTasks() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/tasks`);
      if (!res.ok) throw new Error('Erro ao buscar tasks');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error(err);
      setError('Falha ao carregar tasks. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      alert('O título é obrigatório.');
      return;
    }
    try {
      setError(null);
      const res = await fetch(`${API_URL}/api/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          description,
          status,
        }),
      });
      if (!res.ok) throw new Error('Erro ao criar task');
      const newTask = await res.json();
      setTasks((prev) => [newTask, ...prev]);
      setTitle('');
      setDescription('');
      setStatus('todo');
    } catch (err) {
      console.error(err);
      setError('Falha ao criar nova task.');
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>DevTasks</h1>
        <p className="subtitle">Pequeno CRUD de tarefas para o projeto de DevOps</p>
      </header>

      <main className="content">
        <section className="card">
          <h2>Criar nova tarefa</h2>
          <form className="form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Título *</label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Implementar CI/CD"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Descrição</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detalhes da tarefa..."
                rows={3}
              />
            </div>

            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="todo">A Fazer</option>
                <option value="doing">Em Progresso</option>
                <option value="done">Concluída</option>
              </select>
            </div>

            <button type="submit" className="btn-primary">
              Adicionar tarefa
            </button>
          </form>
        </section>

        <section className="card">
          <div className="card-header">
            <h2>Lista de tarefas</h2>
            <button type="button" className="btn-secondary" onClick={fetchTasks}>
              Atualizar
            </button>
          </div>

          {loading && <p>Carregando tarefas...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && !error && tasks.length === 0 && (
            <p>Nenhuma tarefa cadastrada ainda. Crie a primeira acima! 😀</p>
          )}

          <ul className="tasks-list">
            {tasks.map((task) => (
              <li key={task.id} className={`task-item status-${task.status}`}>
                <div className="task-main">
                  <h3>{task.title}</h3>
                  {task.description && <p>{task.description}</p>}
                </div>
                <div className="task-meta">
                  <span className="badge">{task.status}</span>
                  {task.created_at && (
                    <span className="date">
                      {new Date(task.created_at).toLocaleString('pt-BR')}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
