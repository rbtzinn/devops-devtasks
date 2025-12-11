# DevTasks - Backend

API REST simples para gerenciar tarefas (tasks), usando **Node.js + Express + PostgreSQL** e preparada para rodar em **Docker**.

## Endpoints principais

- `GET /api/tasks` → lista todas as tarefas.
- `POST /api/tasks` → cria uma nova tarefa.
  - Body JSON esperado:
    ```json
    {
      "title": "Estudar DevOps",
      "description": "Ler o enunciado do projeto",
      "status": "todo"
    }
    ```

## Estrutura de pastas

```text
backend/
  Dockerfile
  docker-compose.yml
  package.json
  .env.example
  src/
    index.js
    db.js
    routes/
      tasks.js
```

## Como rodar localmente com Docker

1. **Copie o arquivo `.env.example` para `.env`** e ajuste se quiser:

   ```bash
   cp .env.example .env
   ```

2. **Suba os containers com Docker Compose**:

   ```bash
   docker-compose up --build
   ```

   Isso vai subir:
   - `devtasks_db` → container com PostgreSQL
   - `devtasks_backend` → container com a API (`node src/index.js`)

3. Teste a API:

   - `GET http://localhost:3000/` → deve responder com mensagem "API DevTasks está no ar"
   - `GET http://localhost:3000/api/tasks`
   - `POST http://localhost:3000/api/tasks` com JSON no corpo

## Sem Docker (modo desenvolvimento)

Se você quiser rodar sem Docker (apenas para testar local):

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Garanta que você tem um PostgreSQL rodando e crie o banco `devtasks`.

3. Crie um arquivo `.env` baseado no `.env.example` com as credenciais do seu banco.

4. Rode em modo dev (com nodemon):

   ```bash
   npx nodemon src/index.js
   ```

---

Esse backend será usado pelo frontend React (DevTasks Frontend) que vamos criar depois.
