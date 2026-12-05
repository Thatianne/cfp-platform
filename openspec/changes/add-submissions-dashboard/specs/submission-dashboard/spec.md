# Spec Delta

## Purpose

Permite consultar as propostas de palestra aceitas durante a execução da API e acompanhar seus dados em um dashboard acessível e visualmente consistente com o formulário.

## ADDED Requirements

### Requirement: A API lista as propostas aceitas
A API SHALL fornecer em `GET /api/cfp` todas as propostas aceitas durante a execução atual, como um array de `SpeakerDTO`.

#### Scenario: Não há propostas aceitas
- **WHEN** o cliente consulta `GET /api/cfp` sem propostas registradas
- **THEN** a API responde com sucesso e um array vazio

#### Scenario: Existem propostas aceitas
- **WHEN** o cliente consulta `GET /api/cfp` após propostas válidas terem sido aceitas
- **THEN** a API responde com sucesso e um array contendo os dados e identificadores dessas propostas

### Requirement: O dashboard apresenta as propostas em uma estrutura semântica
O dashboard SHALL carregar as propostas da API e apresentar nome, e-mail, título da palestra e status GDE de cada submissão em uma tabela semântica.

#### Scenario: Propostas carregadas
- **WHEN** a rota `/dashboard` termina de carregar a resposta da API
- **THEN** cada submissão retornada é exibida com nome, e-mail, título da palestra e indicação se o palestrante é GDE

### Requirement: O dashboard comunica estados da consulta
O dashboard SHALL distinguir os estados de carregamento, lista vazia e falha ao consultar as propostas.

#### Scenario: Consulta em andamento
- **WHEN** o dashboard inicia a consulta à API
- **THEN** uma indicação de carregamento é apresentada até a resposta ser recebida

#### Scenario: Lista sem propostas
- **WHEN** a API responde com um array vazio
- **THEN** o dashboard apresenta uma mensagem informando que ainda não há propostas

#### Scenario: Falha na consulta
- **WHEN** a API não pode ser consultada com sucesso
- **THEN** o dashboard apresenta uma mensagem de erro em vez de mostrar a falha como uma lista vazia

### Requirement: O dashboard preserva a identidade visual do formulário
A interface do dashboard SHALL reutilizar a paleta, tipografia, tratamento de superfície e estilo de controles estabelecidos pelo formulário de submissão.

#### Scenario: Dashboard renderizado
- **WHEN** o usuário abre a rota `/dashboard`
- **THEN** a tela mantém a identidade visual do formulário e adapta a apresentação da lista para a largura disponível
