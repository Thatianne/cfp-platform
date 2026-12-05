# Tasks

## 1. API de listagem

- [ ] 1.1 Expor as submissões atuais no `SpeakersService` e registrar um `CfpController` com `GET /cfp`; ampliar os testes da API para verificar a lista vazia e a lista após uma submissão válida, executando `npx nx test api`.

## 2. Dashboard Angular

- [ ] 2.1 Criar `CfpDashboardComponent` para consultar `/api/cfp`, armazenar os resultados em `WritableSignal<SpeakerDTO[]>` e renderizar uma tabela semântica responsiva com o visual do formulário; adicionar testes para linhas e campos exibidos, executando `npx nx test frontend`.
- [ ] 2.2 Representar carregamento, resposta vazia e falha da consulta com estados distintos; adicionar testes para os três estados e executar `npx nx test frontend`.

## 3. Rotas e navegação

- [ ] 3.1 Configurar a rota inicial para o formulário e `dashboard` para o novo componente, deixar o componente raiz renderizar o outlet e adicionar ao formulário um link estilizado para o dashboard; testar a navegação e executar `npx nx test frontend` e `npx nx build frontend`.
