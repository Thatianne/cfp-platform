# Tasks

## 1. Alinhamento da toolchain

- [ ] 1.1 Confirmar que o frontend usa Angular 22 (`~22.2.0`) e verificar a compatibilidade com Nx 24.1.1; ajustar dependências somente se necessário, sem mudar a versão major do Angular, e executar `npx nx build frontend`.
- [ ] 1.2 Substituir a configuração de testes Vitest do frontend por Jest e adaptar o teste inicial existente se necessário; verificar com `npx nx test frontend --runInBand`.

## 2. API de submissão

- [ ] 2.1 Criar o DTO de entrada com validações `class-validator`, rejeitar propriedades extras e conectar o corpo `@Body()` ao endpoint NestJS; adicionar testes Jest que comprovem status 400 para campos ausentes, formato/tipos inválidos e propriedades não permitidas; verificar com `npx nx test api --runInBand`.
- [ ] 2.2 Implementar o serviço em memória e a resposta `SpeakerDTO` com identificador atribuído pela API; adicionar testes Jest para submissão válida e verificar novamente com `npx nx test api --runInBand`.

## 3. Formulário Angular

- [ ] 3.1 Criar o formulário standalone com estado em Signals, integração tipada com `SpeakerDTO`, validação acessível e bloqueio durante envio; adicionar testes Jest para estado inicial do Signal, botão inicialmente desabilitado, habilitação com dados válidos e bloqueio durante submissão; verificar com `npx nx test frontend --runInBand`.

## 4. Integração

- [ ] 4.1 Verificar os projetos compartilhados em conjunto, executando `npx nx run-many --target=test --projects=api,frontend` e `npx nx run-many --target=build --projects=shared-types,api,frontend`; resolver falhas de integração sem alterar o contrato definido na spec.
