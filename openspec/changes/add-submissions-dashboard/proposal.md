# Proposal

## Why

As propostas aceitas pela API ficam disponíveis em memória, mas não há uma interface para consultá-las. Um dashboard permitirá acompanhar as palestras submetidas e acessar a lista a partir do formulário existente.

## What Changes

- Adicionar `GET /api/cfp` em um novo `CfpController`, retornando as submissões existentes como `SpeakerDTO[]`.
- Criar uma tela Angular em `/dashboard` que consulta a API e apresenta as submissões com seus dados em uma estrutura semântica.
- Adicionar navegação do formulário ao dashboard e manter a rota inicial do formulário.
- Reutilizar a identidade visual do formulário na nova tela.

## Capabilities

### New Capabilities

- `submission-dashboard`: consultar e exibir as palestras submetidas, incluindo estados de carregamento, erro e lista vazia.

### Modified Capabilities

- `talk-submission`: oferecer navegação do formulário para o dashboard sem alterar o fluxo de submissão existente.

## Impact

- API NestJS: novo `CfpController` em `/cfp`, integrado ao `SpeakersService` existente e registrado no `AppModule`.
- Frontend Angular: novo `CfpDashboardComponent`, rota `dashboard`, exibição do roteador no componente raiz e link no formulário.
- Contrato: reutiliza `SpeakerDTO` de `shared-types`; não requer novas dependências nem persistência além da memória já existente.
