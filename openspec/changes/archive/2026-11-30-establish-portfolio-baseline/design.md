# Design

## Context

O portfólio reúne conteúdo estático, interações no navegador e publicação pelo GitHub Pages. Não há specs principais ou testes automatizados identificados. A motivação e os limites estão em `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Organizar contratos observáveis por capacidade e relacioná-los ao código atual.
- Distinguir descrição estática de validação executada e facilitar revisão antes da sincronização.

**Non-Goals:**
- Corrigir problemas existentes, introduzir novas funcionalidades ou presumir conformidade de acessibilidade, segurança ou SEO.
- Exigir a preservação de falhas de interface como comportamento desejado.

## Decisions

1. **Deltas por capacidade, não por componente.** Navegação, idiomas, currículo, conteúdo, contato, metadados e publicação possuem responsabilidades observáveis distintas. Uma spec por componente acoplaria os contratos à organização interna.
2. **Revisão de referência como evidência.** Os cenários se baseiam no commit do `main` remoto indicado na proposta. O build e as verificações de navegador usam essa revisão em uma cópia isolada, com as dependências do lockfile e a versão de Node do workflow. Os resultados de execução devem ser registrados separadamente da leitura do código.
3. **Não transformar todos os detalhes em requisitos.** Valores editoriais, bloqueio de copiar/colar e deficiências de acessibilidade não precisam virar obrigações normativas. Devem ser avaliados separadamente em futuras mudanças.
4. **Sincronização posterior à revisão.** Os deltas permanecem nesta mudança até que seus cenários sejam confrontados com o código e a aplicação executada. Isso evita apresentar inferências estáticas como validação prática.

## Risks / Trade-offs

- [A análise inicial não executou o site] → Conferir cenários no navegador e o build em ambiente compatível antes de aceitar a baseline.
- [O texto das specs pode consolidar comportamento acidental] → Revisar cada requisito e remover ou ajustar afirmações que não representem contratos pretendidos; registrar melhorias separadamente.
- [O `main` remoto pode avançar antes da sincronização] → Conferir se a revisão de referência ainda é adequada. Se a referência mudar, atualizar o commit na proposta e repetir as verificações afetadas.
- [O navegador pode bloquear o armazenamento local] → O script usa a chave `portfolioLanguage` para ler e salvar a preferência antes de registrar os controles de idioma, menu e currículo. Se a leitura ou a escrita lançar uma exceção nessa etapa, esses controles não são inicializados. Registrar esse limite na verificação da baseline.
- [Deploy depende de configuração e permissões externas] → Distinguir o workflow versionado de uma publicação efetivamente bem-sucedida; não acionar deploy apenas para esta revisão.

## Migration Plan

Não há migração de dados nem deploy de aplicação. Após revisão e execução das tarefas, sincronizar ou arquivar as specs conforme o fluxo OpenSpec autorizado; caso não sejam aceitas, revisar os deltas antes de sincronizar. Não há rollback de runtime, pois a mudança não altera código.
