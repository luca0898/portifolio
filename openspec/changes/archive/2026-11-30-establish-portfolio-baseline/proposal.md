# Proposal

## Why

O portfólio possui comportamento implementado, mas nenhuma especificação OpenSpec que permita revisá-lo e evoluí-lo com segurança. É necessário estabelecer uma referência brownfield para separar o comportamento existente das melhorias futuras.

## What Changes

- Registrar, nas specs desta mudança, capacidades e cenários fundamentados no commit `201ec0fecb5ab185c68103d8e38e0a04ff5f7459` do `main` remoto. Essa revisão é a referência para a baseline e para sua verificação.
- Revisar a correspondência entre cenários e implementação antes de sincronizar a baseline com as specs principais.
- Tratar problemas identificados na exploração como pendências para decisões futuras, sem instituí-los como requisitos desejados ou corrigi-los nesta mudança.
- Não alterar o comportamento, a interface ou as dependências da aplicação.

## Capabilities

### New Capabilities

- `portfolio-content`: apresentação das seções de conteúdo profissional.
- `site-navigation`: navegação por âncoras e menu móvel.
- `language-selection`: seleção de idioma e persistência local.
- `cv-access`: modal de currículo, download e solicitação por e-mail.
- `contact-links`: acesso aos canais de contato.
- `site-metadata`: metadados e recursos para indexação.
- `static-publication`: geração e publicação estática configuradas.

### Modified Capabilities

Nenhuma: não existem specs principais cadastradas.

## Impact

Os artefatos OpenSpec descrevem `src/pages/index.astro`, `src/components/`, `src/data/translations.js`, `public/`, `astro.config.mjs` e `.github/workflows/deploy.yml`. Não há alteração proposta em código, APIs ou dependências; a sincronização posterior das specs requer revisão e segue o fluxo OpenSpec apropriado.
