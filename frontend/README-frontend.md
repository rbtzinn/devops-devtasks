# DevTasks - Frontend

Frontend em **React + Vite** para consumir a API do backend DevTasks.

- Lista tarefas vindas de `GET /api/tasks`
- Cria novas tarefas via `POST /api/tasks`
- Tudo em JSON, integrando diretamente com o backend feito em Node + Express + PostgreSQL.

## Estrutura

```text
frontend/
  Dockerfile
  nginx.conf
  package.json
  .env.example
  index.html
  vite.config.js
  src/
    main.jsx
    App.jsx
    styles.css
```

## Variáveis de ambiente

Copie o `.env.example` para `.env.local` ou `.env` (Vite lê `VITE_*`):

```bash
cp .env.example .env
```

O valor padrão aponta para backend local:

```env
VITE_API_URL=http://localhost:3000
```

Em produção (por exemplo, backend exposto em algum domínio/porta), basta mudar esse valor.

## Rodando em modo desenvolvimento (sem Docker)

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Garanta que o backend está rodando em `http://localhost:3000` (ou ajuste `VITE_API_URL`).

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

   O Vite normalmente sobe em `http://localhost:5173`.

## Build e Docker

Para gerar uma imagem Docker do frontend e servir com Nginx:

1. Copie `.env.example` para `.env` e ajuste `VITE_API_URL` se necessário.

2. Faça o build e rode o container:

   ```bash
   docker build -t devtasks-frontend .
   docker run -d -p 8080:80 --name devtasks_frontend devtasks-frontend
   ```

3. Acesse em:

   - `http://localhost:8080`

⚠️ Lembre-se: o backend deve estar acessível a partir do container do frontend na URL configurada em `VITE_API_URL`.
