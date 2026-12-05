# Design

## Context

Consulte `proposal.md` para a motivação e `specs/talk-submission/spec.md` para o contrato observável. O workspace Nx possui `frontend/`, `api/` e `shared-types/`; o alias `@cfp-platform/shared-types` já aponta para a biblioteca compartilhada. A interface `SpeakerDTO` define `id`, `name`, `email`, `talkTitle` e `isGDE`.

O Angular declarado no workspace é 22.2 (`~22.2.0`), e o Nx está na versão 24.1.1. O projeto frontend usa o executor de testes Angular baseado em Vitest. A API já tem testes Jest e usa um `ValidationPipe` ainda não configurado globalmente.

## Goals / Non-Goals

**Goals:**

- Adicionar submissão de palestra integrada do formulário Angular ao endpoint NestJS.
- Manter o formato compartilhado de resposta conforme `SpeakerDTO`, com validação explícita do corpo de entrada.
- Cumprir o requisito de Angular 22, Signals, WAI-ARIA e testes Jest em frontend e backend.

**Non-Goals:**

- Persistir dados entre reinícios da API, adicionar banco de dados ou construir administração de propostas.
- Definir autenticação, moderação, notificações ou edição/exclusão de submissões.
- Implementar código ou testes durante esta etapa de planejamento.

## Decisions

### Contrato compartilhado e validação de entrada

O frontend e a API importarão `SpeakerDTO` de `@cfp-platform/shared-types`. O endpoint `POST /api/speakers` receberá os campos de submissão (`name`, `email`, `talkTitle`, `isGDE`) sem `id`; a API atribuirá o identificador e responderá com `SpeakerDTO`. A classe de entrada do NestJS será uma classe concreta decorada com `class-validator` e tipada para corresponder aos campos do contrato. Isso é necessário porque a interface TypeScript `SpeakerDTO` não existe em runtime e não pode receber decoradores de validação.

A validação estrita rejeitará campos ausentes, tipos/formato inválidos e propriedades extras com `400 Bad Request`, usando `ValidationPipe` com whitelist e rejeição de propriedades não permitidas. O handler receberá o corpo por `@Body()`. A resposta de sucesso seguirá o status padrão de criação do NestJS (`201`).

**Alternativas consideradas:** usar diretamente a interface como DTO de entrada, o que não permite validação runtime; ou incluir `id` no payload do cliente, o que transfere indevidamente a atribuição de identidade ao chamador.

### Estado e acessibilidade do formulário

O componente de submissão será standalone. Signals representarão os valores editáveis, estado de envio e resultado; valores derivados determinarão validade e disponibilidade do envio. O botão ficará desabilitado quando o formulário for inválido ou a requisição estiver em andamento. Rótulos associados, mensagens ligadas aos campos e mensagens de estado anunciáveis serão usados junto à semântica HTML nativa e aos atributos WAI-ARIA necessários.

**Alternativas consideradas:** manter estado somente em formulários tradicionais sem Signals, o que contraria o requisito explícito; ou aplicar ARIA sem semântica nativa, aumentando a complexidade sem benefício.

### Armazenamento em memória

As submissões válidas serão mantidas por um serviço da API em memória durante a vida do processo. Não será introduzido banco ou serviço externo nesta entrega, conforme decisão de escopo. O reinício da API perde os dados.

**Alternativa considerada:** armazenamento durável, que exigiria escolher e operar uma tecnologia de persistência não presente no workspace.

### Versões e testes

Angular 22 é um requisito fixo, e as dependências do workspace já declaram a versão `~22.2.0`. Antes do desenvolvimento do formulário, verificar a compatibilidade da combinação atual com Nx 24.1.1 e ajustar dependências relacionadas somente se houver incompatibilidade comprovada, mantendo Angular 22. O alvo de testes do frontend deve usar Jest em vez do executor atual baseado em Vitest; pode ser necessário configurar um ambiente/preset compatível com Angular 22. A API mantém Jest.

Os testes do backend devem executar a validação do corpo por um `ValidationPipe` configurado e comprovar `BadRequestException`/status 400 para payload inválido, além de cobrir uma submissão válida. Os testes do Angular devem confirmar o Signal no estado inicial e que o botão começa desabilitado; também devem cobrir habilitação com dados válidos e bloqueio durante envio.

**Alternativas consideradas:** manter Vitest no frontend, incompatível com o requisito de Jest; ou testar apenas a classe de validação sem executar o pipe, o que não verifica a rejeição HTTP requerida.

## Risks / Trade-offs

- **[Submissões desaparecem quando a API reinicia]** → Documentar esse limite como comportamento previsto; persistência durável fica fora deste escopo.
- **[Angular 22 pode não ser compatível com a combinação atual de Nx e dependências]** → Verificar a matriz de compatibilidade antes da implementação; qualquer ajuste deve preservar Angular 22.
- **[Jest não está atualmente configurado no frontend]** → Adicionar a configuração/preset e o ambiente de teste Angular compatíveis antes de escrever os testes; não presumir que o executor Vitest existente atende ao requisito.
- **[A interface compartilhada inclui `id`, ausente na entrada]** → Tratar a entrada como payload de criação sem `id` e usar `SpeakerDTO` na resposta e nos limites compartilhados, com a classe de validação do backend alinhada aos campos de entrada.

## Migration Plan

1. Confirmar a compatibilidade da toolchain Angular 22 (`~22.2.0`) com Nx 24.1.1, ajustar dependências apenas se necessário sem mudar a versão major do Angular e configurar o alvo Jest do frontend.
2. Implementar a validação e o endpoint da API, depois conectar o formulário standalone ao contrato compartilhado.
3. Executar os testes Jest direcionados e as verificações de build dos projetos afetados.

Não há migração de dados. Em caso de rollback, remover o fluxo de submissão e restaurar a configuração anterior de dependências/testes; nenhuma submissão em memória precisa ser preservada.
