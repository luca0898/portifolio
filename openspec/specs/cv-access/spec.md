# cv-access Specification

## Purpose

Disponibilizar o currículo resumido e um canal para solicitar o currículo completo.

## Requirements

### Requirement: Acesso ao modal de currículo
Após a inicialização do JavaScript da página, o site SHALL permitir abrir o modal de currículo pelo controle de currículo.

#### Scenario: Abertura do modal
- **WHEN** a pessoa ativa o controle de currículo após a inicialização do JavaScript da página
- **THEN** o modal é exibido com as opções de download e solicitação por e-mail.

### Requirement: Fechamento do modal
Após a inicialização do JavaScript da página, o modal SHALL permitir fechamento pelo controle de fechar, clique no fundo e tecla Escape.

#### Scenario: Fechamento pelo teclado
- **WHEN** a pessoa pressiona Escape com o modal aberto
- **THEN** o modal é ocultado.

#### Scenario: Fechamento pelo fundo ou botão
- **WHEN** a pessoa clica no fundo do modal ou no controle de fechar com o modal aberto
- **THEN** o modal é ocultado.

### Requirement: Download do currículo resumido
O modal SHALL oferecer um link de download para o PDF correspondente ao idioma aplicado.

#### Scenario: Currículo em português
- **WHEN** a pessoa escolhe download após aplicar português
- **THEN** o link aponta para `/cv/Luca-Guiraldello-resumo-pt.pdf`.

#### Scenario: Currículo em inglês
- **WHEN** a pessoa escolhe download após aplicar inglês
- **THEN** o link aponta para `/cv/Luca-Guiraldello-resume-us.pdf`.

### Requirement: Solicitação do currículo completo
O modal SHALL oferecer um link de e-mail para solicitar o currículo completo.

#### Scenario: Solicitação por e-mail
- **WHEN** a pessoa ativa a opção de solicitar o currículo completo
- **THEN** o navegador aciona um link `mailto:` com destinatário, assunto e corpo preenchidos.
