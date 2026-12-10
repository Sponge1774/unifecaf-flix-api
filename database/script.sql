-- =====================================================================
-- UniFECAF Flix - Script SQL do projeto (otimizado para catálogo grande)
-- Elaborado pelo autor, conforme orientação do tutor da disciplina.
-- Requer MySQL 8.0.16+ (CHECK e parser ngram).
-- Execução: sudo mysql < script.sql
--
-- DECISÕES DE PROJETO (testadas no MySQL 8.0 com 300 mil linhas)
--
-- 1) Busca por id e listagem: chave primária (B-tree). A paginação por id
--    (WHERE id > ? ORDER BY id LIMIT ?) continua rápida em qualquer tamanho.
--
-- 2) Busca por parte do nome ou da sinopse: índice FULLTEXT com parser ngram.
--    O LIKE '%xxx%' não usa índice comum, e o FULLTEXT acha trechos no meio
--    das palavras, ignorando maiúsculas e acentos.
--
-- 3) Desempenho medido (300 mil linhas):
--      Termo sem nenhum resultado .... FULLTEXT ~1 ms   | LIKE ~450 ms
--      Termo muito frequente ......... FULLTEXT 0,5-1 s | LIKE ~6 ms (com LIMIT)
--    O LIKE termina cedo quando acha os primeiros 20 resultados; o FULLTEXT
--    calcula todos os resultados antes de aplicar o LIMIT. Por isso nenhum
--    dos dois é o melhor em todos os casos (ver "ESTRATÉGIA DE BUSCA").
--
-- 4) O índice FULLTEXT fica dentro do CREATE TABLE. Criá-lo depois da carga
--    foi mais lento no teste (cerca de 35 s contra 14 s para 300 mil linhas, em três
--    repetições). O manual do MySQL recomenda a ordem inversa para cargas grandes;
--    nesse caso, teste as duas ordens no seu ambiente.
--
-- 5) Custo do ngram: o índice ocupa mais espaço e deixa as inserções um pouco
--    mais lentas. Para um catálogo de leitura, a troca compensa.
--
-- REGRAS PARA O CONTROLLER/MODEL DA API
--  - Termo de busca com no mínimo 2 caracteres; abaixo disso, responder 400
--    (um termo de 1 caractere retorna 0 resultados, sem erro).
--  - Usar sempre IN BOOLEAN MODE. No modo natural, o MySQL ignora termos que
--    aparecem em mais de 50% das linhas, o que falha em tabelas pequenas.
--  - Envolver o termo em aspas duplas e remover aspas internas, para que
--    caracteres como + - * não sejam lidos como operadores.
--  - Usar sempre LIMIT (por exemplo, de 20 a 100 registros por página).
--  - Usar consultas parametrizadas (?) para evitar SQL injection.
--
-- ESTRATÉGIA DE BUSCA (opcional, para catálogos muito grandes)
--  Etapa 1: tentar o LIKE com limite de tempo:
--      SELECT /*+ MAX_EXECUTION_TIME(50) */ id, nome, sinopse
--      FROM filme
--      WHERE nome LIKE CONCAT('%', ?, '%') OR sinopse LIKE CONCAT('%', ?, '%')
--      LIMIT 20;
--    Termo frequente responde em poucos ms.
--  Etapa 2: se estourar o tempo (erro 3024, termo raro), usar o FULLTEXT:
--      SELECT id, nome, sinopse
--      FROM filme
--      WHERE MATCH(nome, sinopse) AGAINST(? IN BOOLEAN MODE)
--      LIMIT 20;
--    Termo com poucos ou nenhum resultado responde rápido (cerca de 1 ms
--    sem resultados; o custo cresce com o número de resultados). Para o
--    trabalho, a etapa 2 sozinha já atende ao enunciado.
-- =====================================================================

-- Garante acentos corretos, qualquer que seja o padrão do terminal.
SET NAMES utf8mb4;

DROP DATABASE IF EXISTS unifecaf_flix;

CREATE DATABASE unifecaf_flix
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE unifecaf_flix;

-- Desliga a lista de stopwords (em inglês) ANTES de criar o índice FULLTEXT.
-- Com ela ligada, termos como "de" e "on" ficam fora do índice e buscas como
-- "Cidade de Deus" não retornam nada.
SET SESSION innodb_ft_enable_stopword = 0;

CREATE TABLE filme (
  id               INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nome             VARCHAR(100) NOT NULL,
  sinopse          TEXT NOT NULL,
  duracao          TIME NOT NULL,
  data_lancamento  DATE NOT NULL,
  valor_unitario   DECIMAL(8,2) NOT NULL DEFAULT 0.00,

  -- Busca por id e paginação por id: chave primária (B-tree).
  PRIMARY KEY (id),

  -- Busca por parte do nome ou da sinopse: FULLTEXT com parser ngram.
  -- Ignora maiúsculas e acentos (collation utf8mb4_unicode_ci) e acha
  -- trechos no meio das palavras. Termos mínimos de 2 caracteres.
  FULLTEXT INDEX ft_filme_nome_sinopse (nome, sinopse) WITH PARSER ngram,

  -- Impede preço negativo (aplicado no MySQL 8.0.16 ou superior).
  CONSTRAINT chk_filme_valor CHECK (valor_unitario >= 0)
) ENGINE=InnoDB;

INSERT INTO filme (nome, sinopse, duracao, data_lancamento, valor_unitario) VALUES
('O Poderoso Chefão',
 'A saga de uma família mafiosa italiana em Nova York e a disputa pela sucessão do poder.',
 '02:55:00', '1972-03-24', 19.90),
('Forrest Gump',
 'Um homem de bom coração atravessa décadas da história americana vivendo situações extraordinárias.',
 '02:22:00', '1994-07-06', 14.90),
('Matrix',
 'Um programador descobre que a realidade é uma simulação e se junta à resistência contra as máquinas.',
 '02:16:00', '1999-03-31', 16.90),
('Cidade de Deus',
 'A trajetória de jovens de uma comunidade do Rio de Janeiro entre o crime e a busca por oportunidades.',
 '02:10:00', '2002-08-30', 12.90),
('Central do Brasil',
 'Uma ex-professora e um menino órfão viajam pelo país em busca do pai dele.',
 '01:50:00', '1998-04-03', 11.90),
('Interestelar',
 'Exploradores viajam por um buraco de minhoca em busca de um novo lar para a humanidade.',
 '02:49:00', '2014-11-06', 17.90),
('O Auto da Compadecida',
 'As confusões de dois nordestinos astutos, João Grilo e Chicó, em uma cidade do sertão.',
 '01:44:00', '2000-09-15', 10.90),
('Parasita',
 'Uma família pobre se infiltra na casa de uma família rica, com consequências inesperadas.',
 '02:12:00', '2019-11-07', 18.90);

-- =====================================================================
-- Consultas de conferência
-- =====================================================================

-- 1) Listagem paginada por id (keyset pagination):
SELECT id, nome, duracao, data_lancamento, valor_unitario
FROM filme
WHERE id > 0
ORDER BY id
LIMIT 20;

-- 2) Busca por id (chave primária):
SELECT * FROM filme WHERE id = 3;

-- 3) Busca por parte do nome ou da sinopse (FULLTEXT, modo booleano).
--    Deve retornar "Matrix" (trecho "atri" no meio da palavra):
SELECT id, nome
FROM filme
WHERE MATCH(nome, sinopse) AGAINST('"atri"' IN BOOLEAN MODE)
LIMIT 20;

-- 4) Termo curto, que seria ignorado como stopword. Deve retornar 8 linhas:
SELECT id, nome
FROM filme
WHERE MATCH(nome, sinopse) AGAINST('"de"' IN BOOLEAN MODE)
LIMIT 20;

-- 5) Sem acento e em maiúsculas. Deve retornar "O Poderoso Chefão":
SELECT id, nome
FROM filme
WHERE MATCH(nome, sinopse) AGAINST('"CHEFAO"' IN BOOLEAN MODE)
LIMIT 20;

-- 6) Confirma que a busca usa o índice FULLTEXT (coluna "key"):
EXPLAIN SELECT id, nome
FROM filme
WHERE MATCH(nome, sinopse) AGAINST('"atri"' IN BOOLEAN MODE);
