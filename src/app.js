// Ponto de entrada: configura o Express, monta as rotas e trata erros.
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const YAML = require('yaml');
const swaggerUi = require('swagger-ui-express');
const filmeRoutes = require('./routes/filmeRoutes');
const sistemaRoutes = require('./routes/sistemaRoutes');

// Documentação OpenAPI (docs/openapi.yaml), exibida pelo Swagger UI em /docs.
const openapi = YAML.parse(fs.readFileSync(path.join(__dirname, '..', 'docs', 'openapi.yaml'), 'utf8'));

const app = express();

app.use(cors());
app.use(express.json());

// Rotas versionadas: /v1/controle-filmes/...
app.use('/v1/controle-filmes', filmeRoutes);

// Verificação de saúde da API e do banco: GET /health
app.use('/health', sistemaRoutes);

// Documentação interativa da API: GET /docs
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));

// Rota inexistente -> 404
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

// Erro inesperado (por exemplo, falha no banco) -> 500, sem expor detalhes internos
app.use((erro, req, res, next) => {
  console.error(erro);
  res.status(500).json({ erro: 'Erro interno do servidor.' });
});

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`API UniFECAF Flix em http://localhost:${PORT}/v1/controle-filmes/filme`);
});
