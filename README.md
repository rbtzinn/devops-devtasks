# Projeto DevOps - DevTasks

Este projeto implementa uma aplicação completa para o trabalho de **DevOps**, com:

- Backend em **Node.js + Express + PostgreSQL**
- Frontend em **React + Vite**
- Tudo orquestrado com **Docker / Docker Compose**
- Deploy em **AWS EC2** via **GitHub Actions (CI/CD)**
- Monitoramento com **Zabbix + Grafana (Prometheus + cAdvisor)**
- Testes e documentação de API com **Postman**

## Estrutura de pastas

```text
devops_project/
  backend/               # API Node.js + Express + PostgreSQL
  frontend/              # SPA React + Vite consumindo a API
  monitoring/
    docker-compose-monitoring.yml
    prometheus.yml
  postman/
    DevTasks.postman_collection.json
  .github/
    workflows/
      deploy.yml         # Pipeline de CI/CD para AWS
  docker-compose.yml     # Orquestra backend + frontend + banco
  README.md              # Este arquivo
```

---

## 1. Rodar tudo local com Docker (front + back + db)

Pré-requisitos:

- Docker
- Docker Compose (ou `docker compose` embutido)

Passos:

```bash
cd devops_project

# 1) Copie os arquivos de ambiente de exemplo:
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 2) Suba os serviços
docker compose up --build
```

Isso irá subir:

- `db` → PostgreSQL
- `backend` → API DevTasks (porta `3000`)
- `frontend` → SPA React servida por Nginx (porta `8080`)

### Endereços úteis

- API raiz: `http://localhost:3000/`
- API de tasks:
  - `GET http://localhost:3000/api/tasks`
  - `POST http://localhost:3000/api/tasks`
- Frontend: `http://localhost:8080`

---

## 2. Branches GIT sugeridas

Use no mínimo 3 branches:

- `develop` → Desenvolvimento (features começam daqui)
- `staging` → Ambiente de homologação
- `master` → Produção (deploy na AWS)

Fluxo sugerido:

1. Criar branch de feature a partir de `develop`:
   - `git checkout develop`
   - `git checkout -b feature/minha-feature`
2. Trabalhar, commitar e fazer merge em `develop`.
3. Quando estiver estável, fazer merge de `develop` em `staging`.
4. Após testes no ambiente de staging (AWS ou local), fazer merge de `staging` em `master` para produção.

---

## 3. Deploy na AWS (EC2) com Docker

### 3.1. Criar a instância EC2 (resumo)

1. Acesse o console da AWS e crie uma instância EC2 (ex: Amazon Linux 2 ou Ubuntu).
2. Abra as portas necessárias no **Security Group**:
   - 22 (SSH)
   - 80/8080 (frontend, se quiser expor)
   - 3000 (backend, se quiser expor)
   - 10051, 8081, 3001, 9090, 8082 (se quiser expor o monitoring)
3. Baixe a chave `.pem` e configure o SSH na sua máquina.

### 3.2. Instalar Docker na EC2 (exemplo com Ubuntu)

Conecte via SSH:

```bash
ssh ubuntu@SEU_IP_PUBLICO
```

Instale Docker e Docker Compose:

```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-plugin
sudo usermod -aG docker ubuntu
```

Faça logout e login de novo (para ativar o grupo docker).

### 3.3. Estrutura de deploy

O workflow de CI/CD irá copiar o conteúdo do repositório para `~/devops_project` na EC2 e rodar:

```bash
docker compose up -d --build
```

Assim, quando você der push nas branches `staging` ou `master`, o servidor será atualizado automaticamente.

---

## 4. CI/CD com GitHub Actions

Arquivo: `.github/workflows/deploy.yml`

- Dispara em `push` para as branches:
  - `master`
  - `staging`
- Passos:
  1. Faz checkout do código.
  2. Configura SSH usando a chave privada armazenada em `secrets.EC2_SSH_KEY`.
  3. Usa `rsync` para enviar os arquivos do repositório para a EC2 (`~/devops_project`).
  4. Na EC2, executa `docker compose up -d --build` para subir/atualizar os containers.

### Secrets necessários no GitHub

No repositório, em **Settings > Secrets and variables > Actions > New repository secret**:

- `EC2_HOST` → IP público ou hostname da instância (ex: `ec2-xx-xx-xx-xx.compute-1.amazonaws.com`)
- `EC2_USER` → Usuário SSH (ex: `ubuntu`)
- `EC2_SSH_KEY` → Conteúdo da chave privada (`.pem`) usada para conectar na EC2

---

## 5. Monitoramento com Zabbix + Grafana

Na pasta `monitoring/` há um `docker-compose-monitoring.yml` que sobe:

- `zabbix-db` → Banco PostgreSQL específico para o Zabbix
- `zabbix-server` → Servidor Zabbix
- `zabbix-web` → Interface Web do Zabbix
- `prometheus` → Coleta métricas
- `cadvisor` → Exporta métricas dos containers Docker
- `grafana` → Dashboards para análise

### Como subir o monitoring

```bash
cd devops_project/monitoring
docker compose -f docker-compose-monitoring.yml up -d
```

### Acessos padrão

- Zabbix Web: `http://SEU_HOST:8081`
- Grafana: `http://SEU_HOST:3001`
- Prometheus: `http://SEU_HOST:9090`
- cAdvisor: `http://SEU_HOST:8082`

Você pode cadastrar a instância EC2 ou hosts específicos no Zabbix e configurar datasources no Grafana (Prometheus) para visualizar métricas dos containers.

---

## 6. Postman - Testes e documentação da API

Na pasta `postman/` há o arquivo:

- `DevTasks.postman_collection.json`

Importe essa collection no Postman. Ela contém:

- **GET - Listar tasks**: `GET {{baseUrl}}/api/tasks`
- **POST - Criar task**: `POST {{baseUrl}}/api/tasks`

A variável `{{baseUrl}}` está definida como `http://localhost:3000` por padrão, mas você pode alterar para o endereço da API em produção (ex: `http://SEU_IP:3000`).

Cada request tem um teste simples verificando o **status code** (200 ou 201).

---

## 7. Resumo dos requisitos atendidos

- ✅ Aplicação com **GET/POST** em JSON (API de tasks)
- ✅ Frontend + Backend (React + Node/Express)
- ✅ Banco de dados com **armazenamento e alteração de dados** (PostgreSQL)
- ✅ Tudo containerizado com **Docker** (front, back, db, monitoring)
- ✅ Uso de **GIT + GitHub** com múltiplas branches (develop, staging, master)
- ✅ Deploy em **AWS EC2** (máquina de produção)
- ✅ **CI/CD**: atualiza automaticamente a aplicação na EC2 ao fazer push em `staging`/`master`
- ✅ **Zabbix + Grafana** para monitoramento
- ✅ **Postman** para testes e documentação da API

Você pode usar este repositório como base do seu trabalho, ajustando nomes, descrições e detalhes de implantação conforme a exigência da disciplina.
