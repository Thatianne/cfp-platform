# Talk Submission Specification

## Purpose

Permite que palestrantes enviem propostas de palestra por um formulário acessível, com validação da API e um contrato de dados compartilhado entre frontend e backend.

## Requirements

### Requirement: O formulário permite submeter uma proposta de palestra
O frontend SHALL permitir que o palestrante informe nome, e-mail, título da palestra e se é GDE, e SHALL enviar os dados à API somente quando os campos forem válidos.

#### Scenario: Formulário inicia sem dados e não pode ser enviado
- **WHEN** o formulário é exibido pela primeira vez
- **THEN** os campos estão vazios, o estado de submissão está inativo e o botão de envio está desabilitado

#### Scenario: Campos válidos habilitam o envio
- **WHEN** o palestrante informa nome, e-mail válido, título e o valor booleano de GDE
- **THEN** o botão de envio fica habilitado e o frontend pode enviar a proposta

### Requirement: A API rejeita payloads inválidos
A API SHALL validar estritamente o corpo da requisição de submissão e SHALL responder com `400 Bad Request` quando campos obrigatórios estiverem ausentes, tiverem formato inválido ou o payload incluir propriedades não permitidas.

#### Scenario: Campo obrigatório ausente
- **WHEN** o cliente submete uma proposta sem nome, e-mail, título ou valor booleano de GDE
- **THEN** a API responde com `400 Bad Request`

#### Scenario: E-mail ou tipo de campo inválido
- **WHEN** o cliente submete um e-mail inválido ou um valor não booleano para GDE
- **THEN** a API responde com `400 Bad Request`

#### Scenario: Propriedade não permitida
- **WHEN** o cliente inclui no corpo uma propriedade que não faz parte dos dados aceitos para submissão
- **THEN** a API responde com `400 Bad Request`

### Requirement: A API aceita e representa submissões com o contrato compartilhado
A API SHALL aceitar propostas válidas e retornar os dados do palestrante no formato de `SpeakerDTO`, com um identificador atribuído pela API.

#### Scenario: Submissão válida
- **WHEN** o cliente envia todos os campos obrigatórios em formatos válidos
- **THEN** a API responde com sucesso e retorna um `SpeakerDTO` com identificador

### Requirement: O formulário comunica estado e validação acessivelmente
O formulário SHALL associar rótulos e mensagens de validação aos respectivos campos e SHALL expor o estado indisponível do botão de envio usando semântica acessível.

#### Scenario: Envio indisponível
- **WHEN** o formulário está inválido ou uma submissão está em andamento
- **THEN** o botão de envio está desabilitado e essa condição é comunicada por semântica acessível

### Requirement: Submissões válidas permanecem disponíveis durante a execução da API
A API SHALL manter as submissões aceitas em memória enquanto o processo estiver em execução; a API não garante que elas sobrevivam ao reinício do processo.

#### Scenario: Submissão registrada durante a execução
- **WHEN** uma proposta válida é aceita pela API
- **THEN** seus dados ficam disponíveis na memória da API até o processo ser encerrado
