# Design

## Context

`src/pages/index.astro` carrega `gtag.js` no `<head>`, chama `gtag('config', ...)` ao abrir a página e hospeda o código que aplica `data-i18n`. A preferência de idioma (`portfolioLanguage`) é local. O rodapé atualmente só exibe os direitos autorais. A publicação é estática no GitHub Pages. A motivação está em [proposal.md](proposal.md).

## Goals / Non-Goals

**Goals:**

- Ter um único ponto de ativação do GA4, condicionado à habilitação explícita no build e a um aceite válido.
- Permitir que a pessoa consulte o aviso sem JavaScript e manter aviso e controles no idioma do portfólio quando o seletor estiver disponível.

**Non-Goals:**

- Sincronizar preferências entre dispositivos ou associá-las a uma conta.
- Tratar revogação como exclusão automática dos dados já recebidos pelo Google.
- Introduzir publicidade, um backend de consentimento ou uma plataforma externa de gestão de consentimento.

## Decisions

1. **Carregar a tag sob demanda.** Remover o snippet incondicional e usar um único ponto de inicialização. A medição fica desativada por padrão no build e só pode ser habilitada explicitamente após as confirmações do plano de migração. Mesmo com a medição habilitada, ler um aceite ainda válido ou registrar um novo aceite antes de inserir script remoto, pré-conexão ou comandos de coleta. A inicialização deve ser idempotente e respeitar revogação ou vencimento do aceite enquanto o script carrega. Manter a configuração restrita a GA4 para audiência, com Google Signals, personalização e opções de armazenamento e uso publicitário desabilitadas. Conferir também os destinos vinculados à tag. Foi descartado o Consent Mode avançado: mesmo com armazenamento negado, ele pode enviar sinais sem cookies. O ID `G-P8SYZSY0R9` é público e pode permanecer na configuração cliente.

2. **Registrar apenas a escolha, a versão e a data localmente.** Usar uma chave de `localStorage` distinta de `portfolioLanguage`, sem identificador adicional. A versão representa o texto de consentimento e as finalidades vigentes; mudanças materiais invalidam escolhas anteriores. Como padrão proposto, tanto aceitações quanto recusas valem por 180 dias, contados da escolha explícita, sem renovação automática por visita. Registros vencidos, inválidos ou inacessíveis são tratados como ausência de escolha. Reavaliar a validade na inicialização, no vencimento com a página aberta, quando a aba voltar a ficar visível e quando a página for restaurada do histórico. Se o aceite vencer com a tag ativa, aplicar o mesmo bloqueio de envios usado na revogação, sem registrar uma recusa. A coleta só pode voltar após um novo aceite válido. Preferir esse armazenamento à criação de um cookie de preferências ou ao envio da escolha a um serviço externo.

3. **Bloquear imediatamente ao revogar.** Usar `window['ga-disable-G-P8SYZSY0R9']` para impedir novos envios da integração já carregada, sem tentar comunicar a recusa à tag via sinais sem cookies. Persistir a recusa e remover os cookies de Analytics identificados para o site, incluindo `_ga` e o cookie específico do fluxo, considerando domínio e caminho e preservando preferências funcionais. Aplicar a revogação nas demais abas da mesma origem quando receberem o evento `storage`. Se a gravação falhar, manter o bloqueio na página, tentar remover o aceite antigo e informar que a preferência pode não persistir. A remoção isolada do elemento `<script>` foi descartada porque não interrompe JavaScript já executado.

4. **Usar uma modal dispensável e um aviso renderizado no HTML.** Na primeira visita com medição habilitada e sem escolha válida, abrir um diálogo nativo com o visual do currículo, ações equivalentes de aceitar e recusar e link para o aviso. Fechar, pressionar Esc ou consultar o aviso não registra escolha. O rodapé permite reabrir as preferências. Usar o mesmo fluxo no desenvolvimento local, sem configuração adicional, e manter a habilitação explícita no build de produção. Renderizar o aviso em português na âncora `#privacidade`, inclusive sem JavaScript. Seus cartões, links e controles acompanham o idioma via `data-i18n`.

5. **Vincular o texto às práticas verificadas.** Confirmar responsável e canal (o e-mail público atual é o candidato), categorias e eventos do GA4, cookies e seus prazos, retenção dos dados, compartilhamento, destinos vinculados, eventual mecanismo de transferência internacional, práticas de hospedagem e tratamento de contatos feitos por e-mail. Distinguir a preferência de idioma, a escolha de privacidade, os cookies do Analytics e a retenção no serviço do Google. Esclarecer que abrir o aviso não registra aceite, e que revogar interrompe coleta futura; pedidos de eliminação seguem o canal informado. Não publicar valores ou afirmações de anonimização não verificados.

## Risks / Trade-offs

- **Dados enviados antes da decisão ou após perda de validade** → verificar rede e cookies, incluindo carregamento da tag durante revogação ou vencimento e destinos conectados na conta do GA4. Requisições já enviadas não podem ser desfeitas.
- **Preferências indisponíveis no navegador** → tratar separadamente as falhas de leitura e gravação do idioma para que menu, currículo e controles de privacidade inicializem mesmo quando `portfolioLanguage` estiver inacessível. Usar o conteúdo em português quando não for possível restaurar o idioma na inicialização. Se não for possível ler ou registrar a escolha de privacidade, manter o Analytics bloqueado.
- **Prova de consentimento** → preservar no histórico as versões do aviso e da interface e documentar a validação do fluxo. A escolha local pode ser apagada e não é um registro central recuperável pelo controlador. Antes de habilitar a medição para publicação, o responsável deve validar como demonstrará o consentimento à luz do art. 8º, § 2º, da LGPD; se a evidência prevista não for suficiente, manter a medição desativada até revisar o mecanismo.
- **Amostra menor no GA4** → a redução é esperada: os relatórios passam a refletir visitantes que optaram pela medição.

## Migration Plan

1. Conferir as configurações e as práticas de dados e preparar o aviso bilíngue. Antes de publicar um build com medição habilitada, registrar a confirmação do responsável sobre a configuração efetiva do GA4, os destinos vinculados e a forma de demonstrar o consentimento. Validar na prévia o fluxo do build a publicar.
2. Enquanto houver pendências nessas confirmações, manter o build publicável com a medição desativada e verificar na prévia que nem um aceite válido já armazenado provoca carregamento da tag, gravação de cookies ou envio de eventos. O aviso deve refletir esse estado e conter apenas informações verificadas. Publicar pelo fluxo estático existente. Nenhum cookie do GA4 criado pelo fluxo anterior serve como evidência de consentimento.
3. Se for necessário reverter a integração, publicar uma versão sem coleta de Analytics enquanto o problema é corrigido. A versão que carrega a tag incondicionalmente não deve voltar à produção.

## References

- [LGPD — Lei nº 13.709/2018, arts. 7º, 8º, 9º, 18 e 33](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- [ANPD — Guia orientativo sobre cookies e proteção de dados pessoais](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf)
- [Google — Consent Mode básico e avançado](https://developers.google.com/tag-platform/security/concepts/consent-mode)
- [Google — Controles de privacidade e desativação do Analytics](https://developers.google.com/tag-platform/security/guides/privacy)
