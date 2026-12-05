# Proposal

## Why

O workspace ainda contém apenas a estrutura inicial do Nx, sem um fluxo para palestrantes enviarem propostas de palestra. Esta mudança cria um caminho de submissão consistente entre frontend e API, com validação acessível e um contrato compartilhado.

## What Changes

- Adicionar um formulário standalone de submissão de palestra em Angular, com estado gerenciado por Signals e controles acessíveis com WAI-ARIA.
- Adicionar um endpoint NestJS de submissão que valida estritamente o corpo recebido com `class-validator` e rejeita payloads inválidos com `400 Bad Request`.
- Integrar frontend e API ao `SpeakerDTO` exportado por `shared-types`.
- Incluir testes Jest para rejeição de payload inválido na API e para estado inicial do Signal e bloqueio do botão de envio no Angular.
- Usar Angular 22 no frontend; o workspace já declara as dependências Angular como `~22.2.0`. Antes da implementação, confirmar a compatibilidade da combinação atual com Nx 24.1.1 e ajustar dependências relacionadas somente se necessário, mantendo Angular 22.

## Capabilities

### New Capabilities

- `talk-submission`: submissão de propostas de palestra por palestrantes, incluindo validação do payload e resposta compartilhada entre API e frontend.

### Modified Capabilities

Nenhuma.

## Impact

- Aplicação Angular em `frontend/` e API NestJS em `api/` (o workspace não usa o diretório `apps/` indicado no objetivo).
- Contrato publicado por `shared-types/src/index.ts` e `shared-types/src/lib/shared-types.ts`.
- Configuração e dependências do workspace Nx, especialmente a versão Angular atualmente declarada como 22.
- Testes unitários Jest já são usados no API e no `shared-types`; o alvo de teste Angular está configurado no projeto `frontend`.
