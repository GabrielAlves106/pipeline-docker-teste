# 🚀 Pipeline CI/CD — Node.js + MySQL

API RESTful de gerenciamento de funcionários com Node.js, Express e MySQL, construída com boas práticas de arquitetura, testes automatizados e pipeline CI/CD profissional.

---

## 📁 Estrutura do Projeto

```
├── src/
│   ├── app.js                    # Configuração do Express
│   ├── server.js                 # Ponto de entrada
│   ├── config/
│   │   └── database.js           # Conexão MySQL (pool)
│   ├── controllers/
│   │   └── funcionarioController.js
│   ├── services/
│   │   └── funcionarioService.js # Regras de negócio
│   ├── repositories/
│   │   └── funcionarioRepository.js # Acesso ao banco
│   ├── routes/
│   │   └── funcionarioRoutes.js
│   ├── middlewares/
│   │   └── errorHandler.js       # Tratamento global de erros
│   └── utils/
│       ├── apiResponse.js        # Respostas padronizadas
│       └── math.js               # Utilitários matemáticos
├── tests/
│   └── unit/
│       ├── math.test.js
│       └── funcionarioService.test.js
├── .github/workflows/
│   ├── ci_dev.yml                # CI: lint, testes, build, docker
│   └── ci_prod.yml               # CD: validação + deploy produção
├── .env.example
├── Dockerfile
└── sonar-project.properties
```

---

## 🧰 Tecnologias

| Ferramenta | Função |
|---|---|
| Node.js 24 | Runtime |
| Express 4 | Framework HTTP |
| MySQL 2 | Banco de dados |
| Jest 29 | Testes automatizados |
| ESLint 9 | Linting e padronização |
| SonarCloud | Qualidade de código |
| Docker | Containerização |
| GitHub Actions | CI/CD |

---

## ⚙️ Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env
# Edite .env com suas credenciais do MySQL

# 3. Iniciar servidor
npm start

# Ou em modo watch (auto-reload)
npm run dev
```

---

## 🧪 Testes

```bash
# Todos os testes
npm test

# Apenas testes unitários
npm run test:unit

# Com relatório de cobertura
npm run test:coverage
```

---

## 🔍 Lint

```bash
npm run lint
npm run lint:fix
```

---

## 📡 Endpoints da API

Base URL: `http://localhost:3000`

| Método | Rota | Descrição |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/funcionarios` | Listar todos |
| GET | `/funcionarios/:id` | Buscar por ID |
| POST | `/funcionarios` | Criar funcionário |
| PUT | `/funcionarios/:id` | Atualizar funcionário |
| DELETE | `/funcionarios/:id` | Deletar funcionário |

### Exemplo de corpo (POST/PUT)
```json
{
  "nome": "Gabriel Silva",
  "cargo": "Desenvolvedor Sênior"
}
```

### Exemplo de resposta de sucesso
```json
{
  "success": true,
  "message": "Recurso criado com sucesso",
  "data": { "insertId": 1, "affectedRows": 1 }
}
```

---

## 🔒 Secrets necessários no GitHub

| Secret | Descrição |
|---|---|
| `SONAR_TOKEN` | Token do SonarCloud |
| `SONAR_PROJECT_KEY` | Chave do projeto no SonarCloud |
| `SONAR_ORGANIZATION` | Organização no SonarCloud |
| `DOCKER_USER` | Usuário do Docker Hub |
| `DOCKER_PASS` | Senha/token do Docker Hub |

---

## 🏗️ Arquitetura

```
Request → Route → Controller → Service → Repository → MySQL
                      ↓
               apiResponse (padronização)
                      ↓
               errorHandler (erros globais)
```

Cada camada tem responsabilidade única (SRP):
- **Route**: mapeia URL + método HTTP para um controller
- **Controller**: recebe req, delega ao service, retorna resposta HTTP
- **Service**: regras de negócio, validações
- **Repository**: queries ao banco de dados
