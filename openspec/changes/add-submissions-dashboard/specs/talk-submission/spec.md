# Spec Delta

## ADDED Requirements

### Requirement: O formulário oferece acesso ao dashboard
O formulário SHALL disponibilizar um controle de navegação para abrir o dashboard de propostas sem interferir no envio da proposta.

#### Scenario: Navegação para o dashboard
- **WHEN** o usuário ativa o controle de navegação no formulário
- **THEN** a aplicação abre a rota `/dashboard` e o controle mantém a identidade visual do formulário
