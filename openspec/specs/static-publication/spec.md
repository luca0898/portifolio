# static-publication Specification

## Purpose

Descrever a geração estática do portfólio e o fluxo configurado de publicação.

## Requirements

### Requirement: Geração do site estático
O projeto SHALL fornecer um comando de build que gera o site publicável no diretório `dist/`.

#### Scenario: Build do projeto
- **WHEN** `npm run build` é executado com as dependências instaladas e o ambiente compatível
- **THEN** o build gera os arquivos estáticos em `dist/`.

### Requirement: Publicação configurada
O workflow do GitHub Actions SHALL instalar dependências, executar o build e enviar `dist/` como artefato antes de executar o job de publicação no GitHub Pages.

#### Scenario: Push na branch principal
- **WHEN** `main` recebe um push, inclusive o que resulta de um merge
- **THEN** o GitHub Actions inicia o workflow, e o job de publicação só é executado depois que a instalação, o build e o envio do artefato são concluídos com sucesso. A publicação depende das permissões e da configuração do GitHub Pages.

#### Scenario: Execução manual
- **WHEN** o workflow é acionado manualmente por `workflow_dispatch`
- **THEN** executa o mesmo fluxo, com as mesmas condições para a publicação.
