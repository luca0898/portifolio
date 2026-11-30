# Tasks

## 1. Build e revisão dos contratos

- [x] 1.1 Em uma cópia isolada do commit indicado na proposta, usar Node 20, executar `npm ci` e `npm run build`, verificar `dist/` e registrar o commit, a versão de Node e o resultado. Usar essa mesma cópia nas verificações seguintes.
- [x] 1.2 Comparar `portfolio-content` e `site-navigation` com os componentes da revisão de referência e confirmar, em navegador desktop e móvel, as seções, título, descrição e tecnologias de cada case, âncoras e estados do menu; registrar divergências na revisão dos deltas.
- [x] 1.3 Conferir `language-selection` com o código e testar primeira visita sem preferência, alternância PT/EN, recarga, persistência, título, descrição traduzível e idioma do documento; registrar resultados e divergências. Em separado, verificar e registrar a limitação de inicialização dos controles de idioma, menu móvel e currículo quando o armazenamento local está bloqueado.
- [x] 1.4 Conferir `cv-access` e `contact-links` com o código e testar abertura e fechamento do modal, URLs dos PDFs e destinos dos links sem enviar e-mail; registrar resultados.
- [x] 1.5 Conferir `site-metadata` com o HTML e os arquivos públicos, verificando metadados, robots e sitemap; registrar eventuais diferenças sem corrigi-las nesta mudança.

## 2. Publicação e aceitação da baseline

- [x] 2.1 Confrontar `static-publication` com `.github/workflows/deploy.yml` na revisão de referência: verificar push em `main` (incluindo depois de um merge), acionamento manual e dependência de um build bem-sucedido. Registrar as limitações da verificação sem acionar o deploy.
- [x] 2.2 Revisar os deltas diante dos resultados e distinguir comportamento pretendido de falhas; ajustar apenas os artefatos OpenSpec da mudança e confirmar que cada cenário aceito tem evidência.
- [x] 2.3 Executar `openspec validate establish-portfolio-baseline --strict` e verificar que a mudança é válida.

## Evidências de verificação

- **1.1 — Build:** commit `201ec0fecb5ab185c68103d8e38e0a04ff5f7459`, Node `20.20.2`, `npm ci` e `npm run build` concluídos com sucesso em cópia isolada. O build estático gerou `dist/index.html` e os arquivos públicos.
- **1.2 — Conteúdo e navegação:** as oito seções compostas por `src/pages/index.astro` e os três cases existentes em `ProjectsSection.astro` foram verificados no Chromium `159.0.8154.6` (desktop, 1440 × 900; móvel com toque, 390 × 844). Cada case tinha título, descrição e tecnologias. As seis âncoras navegaram ao destino em ambos os tamanhos; no móvel, o botão abriu e fechou o menu, e cada link recolheu o menu e atualizou `aria-expanded`.
- **1.3 — Idioma:** no Chromium, a primeira visita sem preferência aplicou PT. Os controles desktop e móvel alternaram PT/EN, e a preferência foi restaurada após recarga. Os textos marcados corresponderam ao dicionário, e título, `#meta-description`, `html[lang]` e URL do PDF acompanharam o idioma. Exceções simuladas na leitura e na escrita de `localStorage` interromperam a inicialização e confirmaram a limitação descrita no design.
- **1.4 — Currículo e contato:** os controles de `CvModal.astro` abriram o modal e o fecharam por botão, fundo e Escape. Os downloads em PT e EN retornaram os dois PDFs esperados. O `mailto:` do currículo foi interceptado no clique e verificado com destinatário, assunto e corpo; o e-mail de contato também foi conferido. LinkedIn e GitHub abriram em novas abas nos destinos previstos, com as requisições externas interceptadas. Nenhum e-mail foi enviado.
- **1.5 — Metadados:** no HTML gerado, com JavaScript desativado, foram confirmados título, descrição da página e metadados Open Graph e Twitter. O HTML tem duas tags `meta[name="description"]`; somente `#meta-description` é traduzida pelo script. `/robots.txt` e `/sitemap.xml` responderam com HTTP 200 e referenciaram, respectivamente, o sitemap publicado e a URL principal de `https://lucaguiraldello.net`.
- **2.1 — Publicação:** a leitura de `.github/workflows/deploy.yml` confirmou `push` em `main`, `workflow_dispatch`, Node 20 e a ordem `npm ci` → `npm run build` → envio de `dist/`. O job `deploy` requer sucesso do job `build`, declara o ambiente `github-pages` e usa `actions/deploy-pages`. A verificação se limitou à configuração versionada; não acionou o workflow nem confirmou as permissões efetivas ou a publicação remota.
- **2.2 — Revisão dos deltas:** os cenários de conteúdo e navegação correspondem a 1.2; idioma, a 1.3; currículo e contato, a 1.4; metadados, a 1.5; e publicação estática, a 1.1 e 2.1. A falha de inicialização com armazenamento bloqueado foi confirmada como limitação, e a duplicação de descrições ficou como observação. A spec de metadados exige uma descrição sem exigir a duplicação.
- **2.3 — Validação:** `openspec validate establish-portfolio-baseline --strict` aprovou a mudança.

## Workflow follow-up

- Após revisão e aprovação, sincronizar as specs ou arquivar a mudança usando o fluxo OpenSpec autorizado.
- Tratar correções e melhorias como mudanças separadas, sujeitas a priorização e aprovação.
