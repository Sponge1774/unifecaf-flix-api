<div align="center">

# 🎬 UniFECAF Flix API

API REST de consulta ao acervo de filmes da plataforma de streaming **UniFECAF Flix**, em **Node.js (Express)** e **MySQL**, no padrão **MVC**.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0-6BA539?logo=openapiinitiative&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)

</div>

<p align="center"><b>🇧🇷 Português</b> · <a href="#-english-version">🇺🇸 English</a></p>

Projeto da disciplina *Web Programming for Back End* (UniFECAF), com três consultas ao acervo: listar, buscar por id e filtrar por nome, parte do nome ou sinopse.

## Sumário
- [Funcionalidades](#funcionalidades)
- [Demonstração](#demonstração)
- [Vídeo pitch](#vídeo-pitch)
- [Relatório teórico](#relatório-teórico)
- [Tecnologias](#tecnologias)
- [Arquitetura](#arquitetura)
- [Como executar](#como-executar)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Endpoints](#endpoints)
- [Testes](#testes)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Decisões técnicas](#decisões-técnicas)
- [Script SQL](#script-sql)
- [Uso de IA](#uso-de-ia)
- [Autor](#autor)
- [Licença](#licença)

## Funcionalidades
- Listagem de filmes com paginação por id.
- Busca de um filme pelo id.
- Filtro por nome, parte do nome ou sinopse, sem diferenciar maiúsculas e acentos.
- Validação das entradas e status HTTP adequados (200, 400, 404, 500).
- Verificação de saúde da API e do banco (`/health`).
- Documentação interativa OpenAPI/Swagger (`/docs`).
- Testes no Postman e testes automatizados, executados também por integração contínua.

## Demonstração

Listagem de filmes no Postman (200) e a documentação interativa em `/docs`:

<p align="center">
  <img src="prints/T01_listar_200.png" alt="Postman: listar filmes, status 200" width="48%">
  <img src="prints/A04_docs.png" alt="Documentação Swagger em /docs" width="48%">
</p>

Execução da coleção completa no Postman, com 15 testes aprovados e nenhuma falha:

<p align="center">
  <img src="prints/A06_postman_runner.png" alt="Postman Runner: 15 passed, 0 failed" width="48%">
</p>

Todos os prints de teste ficam em [`prints/`](prints/LEIAME.md).

### Prints dos testes no Postman

| Teste | Requisição | Cenário | Status | Print |
|---|---|---|---|---|
| T01 | `GET /filme` | Listar todos os filmes | 200 | [ver print](prints/T01_listar_200.png) |
| T02 | `GET /filme/3` | Buscar por id existente | 200 | [ver print](prints/T02_buscar_por_id_200.png) |
| T03 | `GET /filtro/filme?nome=matrix` | Filtrar por nome | 200 | [ver print](prints/T03_filtro_nome_200.png) |
| T04 | `GET /filtro/filme?nome=chefao` | Parte do nome, sem acento | 200 | [ver print](prints/T04_filtro_sem_acento_200.png) |
| T05 | `GET /filtro/filme?nome=minhoca` | Filtrar pela sinopse | 200 | [ver print](prints/T05_filtro_sinopse_200.png) |
| T06 | `GET /filme/999` | Id inexistente | 404 | [ver print](prints/T06_id_inexistente_404.png) |
| T07 | `GET /filme/abc` | Id inválido | 400 | [ver print](prints/T07_id_invalido_400.png) |
| T08 | `GET /filtro/filme` | Sem o parâmetro nome | 400 | [ver print](prints/T08_filtro_sem_nome_400.png) |
| T09 | `GET /filtro/filme?nome=a` | Termo de 1 caractere | 400 | [ver print](prints/T09_filtro_1_caractere_400.png) |
| T10 | `GET /filtro/filme?nome=zzzxx` | Filtro sem resultados | 404 | [ver print](prints/T10_filtro_sem_resultado_404.png) |
| Runner | Coleção completa | 15 passed, 0 failed | — | [ver print](prints/A06_postman_runner.png) |


## Vídeo pitch
Apresentação da API, da arquitetura MVC e da demonstração no Postman (até 4 minutos), publicada no YouTube como vídeo não listado:

▶️ **[https://youtu.be/A5HsarajuMo](https://youtu.be/A5HsarajuMo)**

## Relatório teórico
O relatório teórico do trabalho (formato ABNT) está em PDF na pasta `docs/`: [`docs/Parte_Teorica_ABNT_API_Filmes_UniFECAF_Flix.pdf`](docs/Parte_Teorica_ABNT_API_Filmes_UniFECAF_Flix.pdf).

## Tecnologias
| Tecnologia | Uso |
|---|---|
| Node.js 18+ | Ambiente de execução |
| Express 5 | Servidor HTTP e rotas |
| MySQL 8 | Banco de dados relacional |
| mysql2 | Driver do banco, com pool de conexões |
| dotenv | Variáveis de ambiente |
| cors | Acesso entre origens |
| swagger-ui-express e yaml | Documentação OpenAPI em `/docs` |
| Postman | Testes manuais dos endpoints |
| GitHub Actions | Integração contínua |

## Arquitetura
A API segue o padrão MVC. A "view" é a resposta JSON.

```
Cliente → Routes → Controller → Model → MySQL
```

| Camada | Pasta | Responsabilidade |
|---|---|---|
| Routes | `src/routes/` | Liga cada verbo e caminho ao método do Controller |
| Controller | `src/controllers/` | Valida a entrada, chama o Model e escolhe o status HTTP |
| Model | `src/models/` | Único ponto de acesso ao banco, com consultas parametrizadas |

## Como executar

### Pré-requisitos
- Node.js 18 ou superior e npm
- MySQL 8.0.16 ou superior

### Passo a passo
1. Clone o repositório e entre na pasta:
   ```bash
   git clone https://github.com/Sponge1774/unifecaf-flix-api.git
   cd unifecaf-flix-api
   ```
2. Crie o banco e carregue os dados. O `database/script.sql` foi elaborado pelo autor, conforme orientação do tutor da disciplina:
   ```bash
   sudo mysql < database/script.sql
   ```
3. Crie um usuário para a API (substitua a senha):
   ```sql
   CREATE USER 'flix'@'localhost' IDENTIFIED BY 'SuaSenhaAqui';
   GRANT ALL PRIVILEGES ON unifecaf_flix.* TO 'flix'@'localhost';
   FLUSH PRIVILEGES;
   ```
4. Crie o `.env` a partir do modelo e preencha `DB_PASSWORD` (veja [Sobre o arquivo `.env`](#sobre-o-arquivo-env)):
   ```bash
   cp .env.example .env
   ```
5. Instale as dependências e inicie:
   ```bash
   npm install
   npm start
   ```
6. Confira:
   ```bash
   curl http://localhost:3000/health
   ```
   A resposta esperada é `{"status":"ok","banco":"ok"}`. A documentação interativa fica em `http://localhost:3000/docs`.

## Variáveis de ambiente
Definidas no arquivo `.env` (modelo em `.env.example`).

### Sobre o arquivo `.env`
- **O `.env` não está no repositório.** Ele guarda a senha do banco de dados e, por segurança, está no `.gitignore`: nunca deve ser versionado nem enviado.
- **O `.env.example` o substitui.** É um modelo com os nomes das variáveis e sem a senha real.
- **Cada pessoa cria o próprio `.env`:** copie o modelo e preencha `DB_PASSWORD` com a senha do usuário criado no passo 3 de [Como executar](#como-executar).
- Sem o `.env`, a API não conecta ao banco e o `/health` responde `503`.
- A pasta `node_modules/` também não é versionada: o `npm install` a recria a partir do `package.json`.

| Variável | Descrição | Padrão |
|---|---|---|
| `PORT` | Porta da API | `3000` |
| `DB_HOST` | Endereço do MySQL | `127.0.0.1` |
| `DB_PORT` | Porta do MySQL | `3306` |
| `DB_USER` | Usuário do banco | (obrigatória) |
| `DB_PASSWORD` | Senha do usuário | (obrigatória) |
| `DB_NAME` | Nome do banco | `unifecaf_flix` |

## Endpoints

Todos os endpoints de filmes usam o prefixo `/v1/controle-filmes`.

| Método | Rota | Parâmetro | Sucesso | Erros |
|---|---|---|---|---|
| GET | `/v1/controle-filmes/filme` | `limite` (1 a 100, padrão 50) e `apos_id` (opcionais) | 200 | 400, 500 |
| GET | `/v1/controle-filmes/filme/:id` | `id` (inteiro positivo) | 200 | 400, 404, 500 |
| GET | `/v1/controle-filmes/filtro/filme?nome=xxx` | `nome` (2 a 100 caracteres) | 200 | 400, 404, 500 |

Endpoints auxiliares, fora do prefixo:

| Método | Rota | Descrição |
|---|---|---|
| GET | `/health` | 200 se a API e o banco respondem, 503 se o banco não responde |
| GET | `/docs` | Documentação interativa (Swagger UI), gerada de `docs/openapi.yaml` |

### Exemplos

Listagem paginada. Quando `proximo_apos_id` não é `null`, envie-o em `apos_id` para obter a próxima página:

```bash
curl "http://localhost:3000/v1/controle-filmes/filme?limite=2"
```
```json
{
  "total": 2,
  "proximo_apos_id": 2,
  "filmes": [
    { "id": 1, "nome": "O Poderoso Chefão", "...": "..." },
    { "id": 2, "nome": "Forrest Gump", "...": "..." }
  ]
}
```

Busca pelo id:

```bash
curl http://localhost:3000/v1/controle-filmes/filme/3
```
```json
{
  "filme": {
    "id": 3,
    "nome": "Matrix",
    "sinopse": "Um programador descobre que a realidade é uma simulação e se junta à resistência contra as máquinas.",
    "duracao": "02:16:00",
    "data_lancamento": "1999-03-31",
    "valor_unitario": 16.9
  }
}
```

Filtro por nome, parte do nome ou sinopse (aqui, sem acento e em minúsculas):

```bash
curl "http://localhost:3000/v1/controle-filmes/filtro/filme?nome=chefao"
```

### Status HTTP e erros
As respostas de erro seguem o formato `{ "erro": "mensagem" }`.

| Status | Quando | Exemplo |
|---|---|---|
| 200 | Consulta bem-sucedida | `GET /filme/3` |
| 400 | Parâmetro ausente ou inválido | `GET /filme/abc` → `O id deve ser um número inteiro positivo.` |
| 404 | Filme inexistente, filtro sem resultados ou rota desconhecida | `GET /filme/999` → `Filme com id 999 não encontrado.` |
| 500 | Falha inesperada, como erro no banco | `Erro interno do servidor.` (sem detalhes internos) |

## Testes
- **Postman:** importe `postman/UniFECAF-Flix.postman_collection.json` (10 cenários, com verificações automáticas). A API precisa estar rodando. Os prints da execução ficam em `prints/`.
- **Automatizados (Node.js):** `npm test` executa `tests/api.test.js`, com um teste por endpoint. Usa apenas recursos nativos do Node.js, inicia a API em uma porta própria (3999) e exige o MySQL ligado, o script carregado e o `.env` configurado.
- **Integração contínua:** a cada push ou pull request, o workflow `.github/workflows/ci.yml` sobe um MySQL 8, carrega `database/script.sql` e executa `npm test`.

## Estrutura de pastas
```
.github/workflows/ci.yml            integração contínua (GitHub Actions)
database/script.sql                 criação do banco, da tabela e dos dados
docs/openapi.yaml                   documentação OpenAPI 3.0 (exibida em /docs)
docs/Parte_Teorica_ABNT_API_Filmes_UniFECAF_Flix.pdf
                                    relatório teórico (ABNT)
postman/                            coleção de testes do Postman
prints/                             capturas de tela dos testes
src/
  config/db.js                      conexão com o MySQL (pool)
  models/                           consultas ao banco
  controllers/                      validação de entrada e status HTTP
  routes/                           rotas da API e do /health
  app.js                            inicialização do Express
tests/api.test.js                   testes automatizados (npm test)
LICENSE                             licença MIT
.env.example                        modelo das variáveis de ambiente
```

## Decisões técnicas
- **Busca:** índice FULLTEXT (parser ngram) em `nome` e `sinopse`, que encontra trechos no meio das palavras, sem diferenciar maiúsculas e acentos. As *stopwords* ficam desligadas para que termos curtos, como "de", sejam encontrados.
- **Paginação:** por id (`WHERE id > ? ORDER BY id LIMIT ?`), que se mantém rápida em catálogos grandes. O limite máximo é de 100 filmes por requisição.
- **Segurança:** consultas parametrizadas contra SQL injection, validação de todas as entradas, credenciais em variáveis de ambiente, usuário do banco com acesso apenas ao banco da API e erros internos sem detalhes técnicos na resposta.
- **Escalabilidade:** API sem estado, *pool* de conexões (até 10) e versionamento na rota (`/v1`).

## Script SQL
O `database/script.sql` foi elaborado pelo autor, conforme orientação do tutor da disciplina, e cria o banco `unifecaf_flix`, a tabela `filme` e insere oito filmes.

## Uso de IA
Este projeto foi desenvolvido com o apoio da ferramenta de IA generativa Claude (Anthropic) na estrutura do código, nos testes, na documentação e no roteiro do vídeo. A revisão, a execução, os testes e as decisões finais foram do autor. A declaração completa (ferramenta, finalidade e etapa) está na seção 8 do [relatório teórico](docs/Parte_Teorica_ABNT_API_Filmes_UniFECAF_Flix.pdf).

## Autor
**Eduardo Souza Mattos** — Análise e Desenvolvimento de Sistemas, UniFECAF.

## Licença
Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).

---

<a id="-english-version"></a>

<div align="center">

# 🎬 UniFECAF Flix API — English version

REST API for browsing the movie catalog of the **UniFECAF Flix** streaming platform, built with **Node.js (Express)** and **MySQL**, following the **MVC** pattern.

<b><a href="#-unifecaf-flix-api">🇧🇷 Português</a></b> · 🇺🇸 English

</div>

Project for the *Web Programming for Back End* course (UniFECAF), with three catalog queries: list, get by id, and filter by name, part of the name or synopsis.

> **Note:** the API's error messages and the movie data are in Brazilian Portuguese, as in the original project. Examples below keep them unchanged.

## Table of contents
- [Features](#features)
- [Demo](#demo)
- [Pitch video](#pitch-video)
- [Theory report](#theory-report)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Endpoints](#endpoints-1)
- [Tests](#tests)
- [Folder structure](#folder-structure)
- [Technical decisions](#technical-decisions)
- [SQL script](#sql-script)
- [Use of AI](#use-of-ai)
- [Author](#author)
- [License](#license)

## Features
- Movie listing with id-based pagination.
- Get a single movie by id.
- Filter by name, part of the name or synopsis, ignoring case and accents.
- Input validation and proper HTTP status codes (200, 400, 404, 500).
- API and database health check (`/health`).
- Interactive OpenAPI/Swagger documentation (`/docs`).
- Postman tests and automated tests, also run by continuous integration.

## Demo

Movie listing in Postman (200) and the interactive documentation at `/docs`:

<p align="center">
  <img src="prints/T01_listar_200.png" alt="Postman: list movies, status 200" width="48%">
  <img src="prints/A04_docs.png" alt="Swagger documentation at /docs" width="48%">
</p>

Full collection run in Postman, with 15 tests passed and none failed:

<p align="center">
  <img src="prints/A06_postman_runner.png" alt="Postman Runner: 15 passed, 0 failed" width="48%">
</p>

All test screenshots are in [`prints/`](prints/LEIAME.md) (file descriptions in Portuguese).

### Postman test screenshots

| Test | Request | Scenario | Status | Screenshot |
|---|---|---|---|---|
| T01 | `GET /filme` | List all movies | 200 | [view](prints/T01_listar_200.png) |
| T02 | `GET /filme/3` | Get by existing id | 200 | [view](prints/T02_buscar_por_id_200.png) |
| T03 | `GET /filtro/filme?nome=matrix` | Filter by name | 200 | [view](prints/T03_filtro_nome_200.png) |
| T04 | `GET /filtro/filme?nome=chefao` | Partial name, no accent | 200 | [view](prints/T04_filtro_sem_acento_200.png) |
| T05 | `GET /filtro/filme?nome=minhoca` | Filter by synopsis | 200 | [view](prints/T05_filtro_sinopse_200.png) |
| T06 | `GET /filme/999` | Non-existent id | 404 | [view](prints/T06_id_inexistente_404.png) |
| T07 | `GET /filme/abc` | Invalid id | 400 | [view](prints/T07_id_invalido_400.png) |
| T08 | `GET /filtro/filme` | Missing name parameter | 400 | [view](prints/T08_filtro_sem_nome_400.png) |
| T09 | `GET /filtro/filme?nome=a` | 1-character term | 400 | [view](prints/T09_filtro_1_caractere_400.png) |
| T10 | `GET /filtro/filme?nome=zzzxx` | Filter with no results | 404 | [view](prints/T10_filtro_sem_resultado_404.png) |
| Runner | Full collection | 15 passed, 0 failed | — | [view](prints/A06_postman_runner.png) |


## Pitch video
Presentation of the API, the MVC architecture and the Postman demo (up to 4 minutes, in Portuguese), published on YouTube as an unlisted video:

▶️ **[https://youtu.be/A5HsarajuMo](https://youtu.be/A5HsarajuMo)**

## Theory report
The course's theory report (ABNT format, in Portuguese) is available as a PDF in the `docs/` folder: [`docs/Parte_Teorica_ABNT_API_Filmes_UniFECAF_Flix.pdf`](docs/Parte_Teorica_ABNT_API_Filmes_UniFECAF_Flix.pdf).

## Technologies
| Technology | Purpose |
|---|---|
| Node.js 18+ | Runtime |
| Express 5 | HTTP server and routing |
| MySQL 8 | Relational database |
| mysql2 | Database driver, with connection pool |
| dotenv | Environment variables |
| cors | Cross-origin access |
| swagger-ui-express and yaml | OpenAPI documentation at `/docs` |
| Postman | Manual endpoint testing |
| GitHub Actions | Continuous integration |

## Architecture
The API follows the MVC pattern. The "view" is the JSON response.

```
Client → Routes → Controller → Model → MySQL
```

| Layer | Folder | Responsibility |
|---|---|---|
| Routes | `src/routes/` | Maps each verb and path to a Controller method |
| Controller | `src/controllers/` | Validates input, calls the Model and picks the HTTP status |
| Model | `src/models/` | Single point of database access, with parameterized queries |

## Getting started

### Requirements
- Node.js 18 or later and npm
- MySQL 8.0.16 or later

### Step by step
1. Clone the repository and enter the folder:
   ```bash
   git clone https://github.com/Sponge1774/unifecaf-flix-api.git
   cd unifecaf-flix-api
   ```
2. Create the database and load the data. `database/script.sql` was written by the author, as instructed by the course tutor:
   ```bash
   sudo mysql < database/script.sql
   ```
3. Create a user for the API (replace the password):
   ```sql
   CREATE USER 'flix'@'localhost' IDENTIFIED BY 'YourPasswordHere';
   GRANT ALL PRIVILEGES ON unifecaf_flix.* TO 'flix'@'localhost';
   FLUSH PRIVILEGES;
   ```
4. Create `.env` from the template and fill in `DB_PASSWORD` (see [About the `.env` file](#about-the-env-file)):
   ```bash
   cp .env.example .env
   ```
5. Install dependencies and start:
   ```bash
   npm install
   npm start
   ```
6. Check:
   ```bash
   curl http://localhost:3000/health
   ```
   The expected response is `{"status":"ok","banco":"ok"}`. The interactive documentation is at `http://localhost:3000/docs`.

## Environment variables
Defined in the `.env` file (template in `.env.example`).

### About the `.env` file
- **`.env` is not in the repository.** It holds the database password and, for security, is listed in `.gitignore`: it must never be committed or sent.
- **`.env.example` replaces it.** It is a template with the variable names and no real password.
- **Each person creates their own `.env`:** copy the template and set `DB_PASSWORD` to the password of the user created in step 3 of [Getting started](#getting-started).
- Without `.env`, the API cannot connect to the database and `/health` answers `503`.
- The `node_modules/` folder is not versioned either: `npm install` recreates it from `package.json`.

| Variable | Description | Default |
|---|---|---|
| `PORT` | API port | `3000` |
| `DB_HOST` | MySQL host | `127.0.0.1` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | Database user | (required) |
| `DB_PASSWORD` | User password | (required) |
| `DB_NAME` | Database name | `unifecaf_flix` |

## Endpoints

All movie endpoints use the `/v1/controle-filmes` prefix.

| Method | Route | Parameter | Success | Errors |
|---|---|---|---|---|
| GET | `/v1/controle-filmes/filme` | `limite` (1 to 100, default 50) and `apos_id` (both optional) | 200 | 400, 500 |
| GET | `/v1/controle-filmes/filme/:id` | `id` (positive integer) | 200 | 400, 404, 500 |
| GET | `/v1/controle-filmes/filtro/filme?nome=xxx` | `nome` (2 to 100 characters) | 200 | 400, 404, 500 |

Auxiliary endpoints, outside the prefix:

| Method | Route | Description |
|---|---|---|
| GET | `/health` | 200 if the API and database respond, 503 if the database does not |
| GET | `/docs` | Interactive documentation (Swagger UI), generated from `docs/openapi.yaml` |

### Examples

Paginated listing. When `proximo_apos_id` is not `null`, send it as `apos_id` to get the next page:

```bash
curl "http://localhost:3000/v1/controle-filmes/filme?limite=2"
```
```json
{
  "total": 2,
  "proximo_apos_id": 2,
  "filmes": [
    { "id": 1, "nome": "O Poderoso Chefão", "...": "..." },
    { "id": 2, "nome": "Forrest Gump", "...": "..." }
  ]
}
```

Get by id:

```bash
curl http://localhost:3000/v1/controle-filmes/filme/3
```
```json
{
  "filme": {
    "id": 3,
    "nome": "Matrix",
    "sinopse": "Um programador descobre que a realidade é uma simulação e se junta à resistência contra as máquinas.",
    "duracao": "02:16:00",
    "data_lancamento": "1999-03-31",
    "valor_unitario": 16.9
  }
}
```

Filter by name, part of the name or synopsis (here, without accent and in lowercase):

```bash
curl "http://localhost:3000/v1/controle-filmes/filtro/filme?nome=chefao"
```

### HTTP status and errors
Error responses use the format `{ "erro": "message" }` (messages in Portuguese).

| Status | When | Example |
|---|---|---|
| 200 | Successful query | `GET /filme/3` |
| 400 | Missing or invalid parameter | `GET /filme/abc` → `O id deve ser um número inteiro positivo.` ("The id must be a positive integer.") |
| 404 | Movie not found, filter with no results or unknown route | `GET /filme/999` → `Filme com id 999 não encontrado.` ("Movie with id 999 not found.") |
| 500 | Unexpected failure, such as a database error | `Erro interno do servidor.` ("Internal server error.", with no internal details) |

## Tests
- **Postman:** import `postman/UniFECAF-Flix.postman_collection.json` (10 scenarios, with automatic checks). The API must be running. Run screenshots are in `prints/`.
- **Automated (Node.js):** `npm test` runs `tests/api.test.js`, with one test per endpoint. It uses only native Node.js features, starts the API on its own port (3999) and requires MySQL running, the script loaded and `.env` configured.
- **Continuous integration:** on every push or pull request, the `.github/workflows/ci.yml` workflow starts a MySQL 8, loads `database/script.sql` and runs `npm test`.

## Folder structure
```
.github/workflows/ci.yml            continuous integration (GitHub Actions)
database/script.sql                 database, table and data creation
docs/openapi.yaml                   OpenAPI 3.0 documentation (served at /docs)
docs/Parte_Teorica_ABNT_API_Filmes_UniFECAF_Flix.pdf
                                    theory report (ABNT)
postman/                            Postman test collection
prints/                             test screenshots
src/
  config/db.js                      MySQL connection (pool)
  models/                           database queries
  controllers/                      input validation and HTTP status
  routes/                           API and /health routes
  app.js                            Express startup
tests/api.test.js                   automated tests (npm test)
LICENSE                             MIT license
.env.example                        environment variables template
```

## Technical decisions
- **Search:** FULLTEXT index (ngram parser) on `nome` and `sinopse`, which finds fragments inside words, ignoring case and accents. *Stopwords* are turned off so that short terms, such as "de", are found.
- **Pagination:** by id (`WHERE id > ? ORDER BY id LIMIT ?`), which stays fast on large catalogs. The maximum is 100 movies per request.
- **Security:** parameterized queries against SQL injection, validation of all inputs, credentials in environment variables, a database user with access only to the API's database, and internal errors without technical details in the response.
- **Scalability:** stateless API, connection *pool* (up to 10) and route versioning (`/v1`).

## SQL script
`database/script.sql` was written by the author, as instructed by the course tutor, and creates the `unifecaf_flix` database, the `filme` table and inserts eight movies.

## Use of AI
This project was developed with the support of the generative AI tool Claude (Anthropic) for the code structure, tests, documentation and the video script. Review, execution, testing and final decisions were made by the author. The full declaration (tool, purpose and stage) is in section 8 of the [theory report](docs/Parte_Teorica_ABNT_API_Filmes_UniFECAF_Flix.pdf), written in Portuguese.

## Author
**Eduardo Souza Mattos** — Systems Analysis and Development, UniFECAF.

## License
Released under the MIT license. See the [LICENSE](LICENSE) file.
