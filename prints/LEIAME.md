# Prints dos testes (Postman)

Salve aqui uma captura de tela por teste, com o nome abaixo.
Cada print deve mostrar a requisição, o status da resposta e o corpo (e a aba "Test Results" quando houver).

| Arquivo | Teste | Requisição | Esperado |
|---|---|---|---|
| `T01_listar_200.png` | T1 | GET /filme | 200 |
| `T02_buscar_por_id_200.png` | T2 | GET /filme/3 | 200 |
| `T03_filtro_nome_200.png` | T3 | GET /filtro/filme?nome=matrix | 200 |
| `T04_filtro_sem_acento_200.png` | T4 | GET /filtro/filme?nome=chefao | 200 |
| `T05_filtro_sinopse_200.png` | T5 | GET /filtro/filme?nome=minhoca | 200 |
| `T06_id_inexistente_404.png` | T6 | GET /filme/999 | 404 |
| `T07_id_invalido_400.png` | T7 | GET /filme/abc | 400 |
| `T08_filtro_sem_nome_400.png` | T8 | GET /filtro/filme | 400 |
| `T09_filtro_1_caractere_400.png` | T9 | GET /filtro/filme?nome=a | 400 |
| `T10_filtro_sem_resultado_404.png` | T10 | GET /filtro/filme?nome=zzzxx | 404 |
| `T11_npm_test.png` | Automatizados | `npm test` (3 testes aprovados) | 3 pass |
| `A01_versoes.png` a `A05_pre_teste_curl.png` | Apoio | Versões, API iniciada, `/health`, `/docs` e pré-teste com `curl` | — |
| `A06_postman_runner.png` | Runner | Coleção completa no Postman | 15 passed, 0 failed |
| `A07_estrutura_projeto.png` | Apoio | Estrutura do projeto no VS Code (pastas MVC e `prints/`) | — |
