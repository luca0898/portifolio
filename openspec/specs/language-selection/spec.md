# language-selection Specification

## Purpose

Permitir a apresentação dos textos traduzíveis do portfólio em português ou inglês.

## Requirements

### Requirement: Seleção de idioma
Com JavaScript e acesso de leitura e escrita ao armazenamento local, o site SHALL permitir alternar entre português e inglês nos controles de idioma disponíveis.

#### Scenario: Alternância de idioma
- **WHEN** a pessoa ativa um controle de idioma com JavaScript e armazenamento local disponíveis
- **THEN** os textos marcados para tradução são atualizados para o outro idioma e a escolha é armazenada no navegador.

### Requirement: Restauração do idioma
Com JavaScript e acesso de leitura e escrita ao armazenamento local, o site SHALL restaurar a preferência de idioma armazenada no navegador, usando português quando não houver preferência.

#### Scenario: Primeira visita sem preferência
- **WHEN** a página é carregada com JavaScript e armazenamento local disponíveis, sem preferência de idioma armazenada
- **THEN** o português é aplicado.

#### Scenario: Visita com preferência em inglês
- **WHEN** a página é carregada com JavaScript e armazenamento local disponíveis, com inglês armazenado
- **THEN** os textos marcados são apresentados em inglês.

### Requirement: Atualização dos atributos associados ao idioma
O site SHALL atualizar o idioma do documento, o título, a descrição identificada para tradução e o link de download do currículo ao aplicar um idioma.

#### Scenario: Aplicação do inglês
- **WHEN** o inglês é aplicado após a inicialização do JavaScript da página
- **THEN** o idioma do documento é `en`, o título e a descrição traduzível são atualizados e o link aponta para o currículo em inglês.
