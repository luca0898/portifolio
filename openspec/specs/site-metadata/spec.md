# site-metadata Specification

## Purpose

Disponibilizar metadados e arquivos públicos que auxiliam indexação e compartilhamento.

## Requirements

### Requirement: Metadados da página
A página SHALL fornecer título, ao menos uma descrição da página e metadados de compartilhamento Open Graph e Twitter.

#### Scenario: Leitura dos metadados
- **WHEN** um consumidor lê o HTML da página principal
- **THEN** encontra título, uma descrição da página e metadados para compartilhamento.

### Requirement: Recursos de indexação
O site SHALL disponibilizar `robots.txt` e `sitemap.xml` públicos com referência à URL do site.

#### Scenario: Descoberta do sitemap
- **WHEN** um consumidor acessa `/robots.txt`
- **THEN** encontra uma referência ao sitemap publicado.

#### Scenario: Leitura do sitemap
- **WHEN** um consumidor acessa `/sitemap.xml`
- **THEN** encontra a URL da página principal.
