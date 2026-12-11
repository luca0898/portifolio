# privacy-notice Specification

## Purpose

Permitir que qualquer visitante consulte como o portfólio trata dados pessoais e saiba como exercer seus direitos.

## Requirements

### Requirement: Aviso de privacidade acessível sem consentimento
O site SHALL tornar o aviso de privacidade acessível pelo rodapé em qualquer versão e pela solicitação de consentimento quando a medição estiver habilitada, sem exigir aceite ou recusa. O aviso SHALL acompanhar o idioma ativo do portfólio e permanecer consultável em português quando JavaScript estiver indisponível.

#### Scenario: Consulta antes de decidir
- **WHEN** o visitante segue o link do aviso na solicitação de consentimento
- **THEN** consegue ler o aviso sem registrar uma escolha e sem ativar a medição.

#### Scenario: Consulta após escolha ou sem JavaScript
- **WHEN** o visitante segue o link do rodapé após escolher ou com JavaScript desabilitado
- **THEN** consegue consultar o aviso mesmo sem a solicitação de consentimento visível.

#### Scenario: Mudança de idioma
- **WHEN** o visitante alterna o idioma do portfólio
- **THEN** o aviso e, quando disponíveis, os controles de consentimento são apresentados no idioma selecionado, sem alterar a escolha de medição.

#### Scenario: Consulta com a medição desativada
- **WHEN** o visitante consulta o aviso pelo rodapé em uma versão com a medição desativada
- **THEN** consegue ler o aviso sem passar por uma solicitação de consentimento e encontra a informação de que a medição não está ativa nessa versão.

### Requirement: Transparência sobre o tratamento
O aviso SHALL descrever as práticas efetivas do portfólio, incluindo categorias de dados, finalidades, bases legais, períodos ou critérios de retenção e compartilhamento, com informação sobre eventual transferência internacional.

#### Scenario: Consulta sobre medição de audiência
- **WHEN** o visitante lê a seção de medição de audiência em uma versão com a medição habilitada
- **THEN** encontra a finalidade, a base de consentimento, as categorias de dados e cookies usados, o papel do Google, os prazos de retenção aplicáveis e como recusar ou retirar a escolha.

#### Scenario: Consulta sobre outros tratamentos
- **WHEN** o visitante lê as práticas que não dependem do aceite para medição
- **THEN** encontra a finalidade e a duração do armazenamento do idioma e da escolha de privacidade, bem como as informações aplicáveis sobre hospedagem e contatos enviados por e-mail, diferenciadas da coleta do Analytics.

### Requirement: Identificação do responsável e exercício de direitos
O aviso SHALL identificar o responsável pelo tratamento, informar um canal de contato para exercício dos direitos previstos na LGPD e indicar a data de atualização.

#### Scenario: Solicitação de um direito
- **WHEN** o visitante consulta o aviso para exercer um direito, como acesso, correção ou eliminação quando aplicável
- **THEN** encontra a identificação do responsável, os direitos aplicáveis e como fazer a solicitação pelo canal informado.
