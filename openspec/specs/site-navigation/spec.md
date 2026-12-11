# site-navigation Specification

## Purpose

Permitir que visitantes percorram o portfólio de página única por navegação e âncoras.

## Requirements

### Requirement: Navegação por seções
O site SHALL fornecer links para as seções sobre, experiências, formações, habilidades, projetos e referências na página principal.

#### Scenario: Seleção de uma seção
- **WHEN** a pessoa ativa um link de seção no menu
- **THEN** o navegador navega para a âncora correspondente na página.

### Requirement: Menu móvel
Após a inicialização do JavaScript da página, o site SHALL permitir abrir e fechar o menu móvel pelo controle de menu.

#### Scenario: Alternância do menu
- **WHEN** a pessoa ativa o controle do menu móvel após a inicialização do JavaScript da página
- **THEN** a visibilidade do menu e o estado expandido do controle são alternados.

#### Scenario: Seleção de link no menu móvel
- **WHEN** a pessoa clica diretamente em um link do menu móvel após a inicialização do JavaScript da página
- **THEN** o menu é ocultado e o controle passa ao estado recolhido.
