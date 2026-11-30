# portfolio-content Specification

## Purpose

Apresentar em uma única página as informações profissionais e os projetos do portfólio.

## Requirements

### Requirement: Apresentação do conteúdo profissional
O site SHALL apresentar as seções de apresentação, sobre, experiências, formação, certificações, habilidades, projetos e referências.

#### Scenario: Acesso à página principal
- **WHEN** uma pessoa acessa a rota `/`
- **THEN** a página apresenta as seções de conteúdo profissional e projetos.

### Requirement: Apresentação dos projetos
O site SHALL apresentar os projetos como cases com título, descrição e tecnologias.

#### Scenario: Consulta de projetos
- **WHEN** uma pessoa percorre a seção de projetos
- **THEN** encontra título, descrição e tecnologias em cada case publicado.
