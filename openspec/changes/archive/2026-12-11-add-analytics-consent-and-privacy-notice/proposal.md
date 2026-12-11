# Proposal

## Why

O portfólio carrega o Google Analytics na abertura da página, antes de o visitante poder decidir sobre a medição de audiência. A mudança dá ao visitante controle sobre essa coleta opcional e torna as práticas de tratamento do site consultáveis em um aviso de privacidade, no contexto da LGPD.

## What Changes

- Solicitar consentimento para a medição de audiência com opções equivalentes de aceitar e recusar. Carregar a Google tag somente após aceite explícito e manter o portfólio disponível independentemente da escolha.
- Lembrar a escolha no navegador e permitir alterá-la em um controle permanente no rodapé enquanto a medição estiver habilitada. Interromper a coleta se o aceite vencer, mesmo com a página aberta, ou for retirado. Na retirada, remover também os cookies de Analytics controlados pelo site.
- Publicar um aviso de privacidade em português e inglês, acessível da solicitação de consentimento e do rodapé, com dados tratados, finalidades, bases legais, compartilhamento, retenção e canal para exercer direitos.
- Validar as práticas de tratamento antes de publicar o aviso, incluindo os recursos de publicidade e eventual transferência internacional. Manter a medição desativada por padrão no build e só habilitá-la após registrar as confirmações da configuração efetiva do GA4, dos destinos vinculados e da forma de demonstrar o consentimento.

## Capabilities

### New Capabilities

- `analytics-consent`: escolha informada, persistência e revogação do consentimento para medição de audiência, com a tag bloqueada por padrão.
- `privacy-notice`: acesso ao aviso de privacidade bilíngue e informação sobre o tratamento efetivo de dados e os direitos do visitante.

### Modified Capabilities

## Impact

- `src/pages/index.astro`: carregamento condicional do GA4 no lugar da configuração incondicional atual.
- `src/components/SiteFooter.astro`, componentes de privacidade e `src/data/translations.js`: preferências e aviso integrados ao portfólio estático e ao seletor de idioma.
- Propriedade GA4 e hospedagem GitHub Pages: fontes para validar a coleta e o texto do aviso. Os relatórios do GA4 contarão apenas visitas com consentimento válido.
- A mudança usa o site estático existente, sem backend ou plataforma externa de gestão de consentimento. O ID de métricas público `G-P8SYZSY0R9` continua visível no navegador quando a tag é carregada.
