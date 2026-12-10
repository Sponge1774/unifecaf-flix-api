// Testes automatizados da API de Filmes UniFECAF Flix.
// Usam apenas recursos nativos do Node.js (node:test, node:assert e fetch), sem dependências extras.
//
// Como executar:  npm test
// Requisitos: MySQL ligado, script SQL carregado e arquivo .env configurado.
//
// Cada teste cobre um dos três endpoints. Os dados esperados são lidos da própria API,
// então os testes continuam válidos se os dados do script SQL forem alterados.

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');

const PORT = process.env.TEST_PORT || '3999';
const BASE = `http://localhost:${PORT}/v1/controle-filmes`;
const RAIZ = path.join(__dirname, '..');

let servidor;

// Espera a API responder (até 10 segundos).
async function aguardarServidor() {
  for (let tentativa = 0; tentativa < 50; tentativa++) {
    try {
      await fetch(`${BASE}/filme?limite=1`);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw new Error('A API não respondeu. Confira se o MySQL está ligado e se o .env está correto.');
}

// Antes dos testes: inicia a API em uma porta própria, sem mexer na que você usa no Postman.
before(async () => {
  servidor = spawn(process.execPath, [path.join(RAIZ, 'src', 'app.js')], {
    cwd: RAIZ,
    env: { ...process.env, PORT },
    stdio: 'ignore'
  });
  await aguardarServidor();
});

// Depois dos testes: encerra a API.
after(() => {
  if (servidor) servidor.kill();
});

async function listarFilmes() {
  const resposta = await fetch(`${BASE}/filme`);
  return (await resposta.json()).filmes;
}

test('Teste 1 - GET /filme lista os filmes (status 200)', async () => {
  const resposta = await fetch(`${BASE}/filme`);
  assert.equal(resposta.status, 200);

  const corpo = await resposta.json();
  assert.ok(Array.isArray(corpo.filmes) && corpo.filmes.length > 0, 'a lista não pode estar vazia');
  assert.equal(corpo.total, corpo.filmes.length);
});

test('Teste 2 - GET /filme/:id devolve o filme pedido (status 200)', async () => {
  const esperado = (await listarFilmes())[0];

  const resposta = await fetch(`${BASE}/filme/${esperado.id}`);
  assert.equal(resposta.status, 200);

  const { filme } = await resposta.json();
  assert.equal(filme.id, esperado.id);
  assert.equal(filme.nome, esperado.nome);
});

test('Teste 3 - GET /filtro/filme?nome=xxx encontra o filme por parte do nome (status 200)', async () => {
  const esperado = (await listarFilmes())[0];

  // Usa a maior palavra do nome (por exemplo, "Poderoso" em "O Poderoso Chefão").
  const termo = esperado.nome.split(/\s+/).sort((a, b) => b.length - a.length)[0];

  const resposta = await fetch(`${BASE}/filtro/filme?nome=${encodeURIComponent(termo)}`);
  assert.equal(resposta.status, 200);

  const corpo = await resposta.json();
  assert.ok(
    corpo.filmes.some((filme) => filme.id === esperado.id),
    `o filtro por "${termo}" deveria retornar o filme ${esperado.id}`
  );
});
