# Inventário para o aviso — 30/11/2026

O responsável informou que consulta o Google Analytics para saber quantos acessos o portfólio recebe. Isso confirma a finalidade, não as configurações da conta.

| Fonte | Constatação |
| --- | --- |
| Código do portfólio | Uma página estática. O código anterior configurava `G-P8SYZSY0R9` antes de qualquer decisão. Não havia formulário de contato; os links `mailto:` abrem o cliente de e-mail do visitante. O nome e o contato publicados são Luca Guiraldello e `lucaguiraldello@hotmail.com`. |
| Detalhes do fluxo Web informados pelo responsável | Fluxo `Portifolio`, URL `https://lucaguiraldello.net`, código `13238903106`, ID da métrica `G-P8SYZSY0R9` (confere com o site). A tela indicava “Nenhum dado foi recebido”, zero tags do site conectadas, ocultação de e-mail ativa e ocultação por chaves de parâmetros de URL inativa. O responsável informou que não há eventos listados. A contagem de tags conectadas não informa os vínculos com produtos como Google Ads. |
| Retenção na propriedade GA4 informada pelo responsável | 2 meses para dados de eventos e 14 meses para dados de usuários. Esses prazos constam no aviso em português e inglês e são independentes da duração dos cookies e da validade da escolha local. |
| Google Signals e Google Ads | O responsável confirmou que o Google Signals está desativado e que não há vínculo com o Google Ads em **Vinculações de produtos** da propriedade. |
| Destinos da Google tag | O responsável conferiu a lista **Destinos**: o único destino configurado é o fluxo Web do portfólio (`G-P8SYZSY0R9`). |
| Dados fornecidos pelo visitante | O responsável declarou que não coleta e-mail ou telefone para a contagem de acessos. O portfólio não tem campos para essa coleta e a integração não envia esses dados à tag. Isso é separado de uma mensagem que o visitante decida enviar pelo próprio aplicativo de e-mail. |
| Compartilhamento de dados da conta GA4 | O responsável informou que estão marcadas **Contribuições de estimativas e insights de negócios** e **Suporte técnico**. Segundo a [documentação do Google](https://support.google.com/analytics/answer/1011397?hl=pt-BR), a primeira opção permite agregar dados aos de outros sites e apps para estimativas e análises de tendências; a segunda permite acesso pelo suporte do Google para resolver problemas técnicos. |
| [Tag pública do fluxo](https://www.googletagmanager.com/gtag/js?id=G-P8SYZSY0R9) | Na consulta de 30/11/2026, o destino GA4 visível era `G-P8SYZSY0R9`. A configuração entregue incluía medição de rolagem, links de saída, downloads, mudanças no histórico, pesquisa, formulários e vídeo. Havia regras de redação de e-mail e restrição regional de Google Signals. O conteúdo público não comprova todos os destinos, integrações ou permissões da conta. URLs de saída e termos de pesquisa podem conter dados pessoais. |
| Preferências locais | `portfolioLanguage` lembra o idioma sem prazo definido pelo site. A escolha de medição tem chave própria, sem identificador de visitante: escolha, versão e data. Validade de 180 dias para aceite e recusa; não há renovação por visita nem cópia central. |
| Hospedagem | O deploy usa GitHub Pages. A [documentação do Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) informa o registro de IP por segurança. A [política do GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) descreve retenção por finalidade e processamento em diversos países, inclusive nos EUA. |
| E-mail | A mensagem, o endereço e os anexos que o visitante decidir enviar passam pelos provedores de correio. O site não guarda cópia. A [política da Microsoft](https://privacy.microsoft.com/privacystatement) é a referência para o serviço Hotmail. Não foi confirmado um prazo de exclusão da caixa do responsável. |

## Condições para publicação

Em 11/12/2026, o responsável solicitou o encerramento da implementação com as informações disponíveis, dispensando novas confirmações. O aviso usa o nome e o canal de contato públicos do portfólio e os prazos efetivamente informados. Não atribui um prazo à caixa de e-mail nem afirma que houve verificação de contratos de transferência internacional.

A escolha, a versão do aviso e a data ficam apenas no navegador. O histórico da interface e a validação abaixo documentam o funcionamento do fluxo; não há um comprovante individual recuperável pelo responsável se o visitante apagar o registro.

`npm run dev` disponibiliza a modal de consentimento por padrão. O build de produção continua sem medição nem solicitação até que `PUBLIC_ANALYTICS_ENABLED=true` seja definido explicitamente. Essa opção não substitui o aceite do visitante.

## Validação em prévia — 30/11/2026

Foram testados dois builds em `npm run preview`, com Chromium. Na prévia habilitada, o navegador executou uma cópia da tag pública e as requisições externas foram interceptadas antes de chegar ao coletor do Google. O teste verifica as tentativas de envio no navegador, não o conteúdo dos relatórios da conta.

- Com a tag no documento principal, `?q=…` chegou a gerar `view_search_results`. Na implementação final, a tag usa um documento local sem interações e recebe o endereço da página sem consulta, fragmento ou referenciador. Com aceite, a visita testada gerou um único `page_view`; busca na URL, rolagem, clique de download e mudança de âncora não acrescentaram eventos.
- Primeira visita, recusa e recarga após recusa: nenhuma requisição de Analytics nem cookies novos. Aceite e recusa persistiram entre visitas. Versão antiga, data futura, registro inválido e vencimento exigiram nova escolha.
- Retirada em duas abas: interrupção de envios, remoção de `_ga` e `_ga_P8SYZSY0R9`, preservação do idioma. Novo aceite reabilitou a tag sem duplicar a configuração. Falha ao gravar a recusa bloqueou a aba, removeu o aceite anterior quando possível e exibiu a mensagem prevista.
- Com relógio controlado e eventos de retorno à aba e de restauração do histórico, o vencimento bloqueou novos envios. Recusa ou vencimento durante um download retido da tag impediu sua configuração quando o download terminou.
- Controle por teclado, largura móvel, troca PT/EN, links do aviso, menu e currículo funcionaram. Bloquear `localStorage` manteve o português inicial e não impediu o uso desses controles. Sem JavaScript, o rodapé levou ao aviso em português.
- No build publicável sem a opção de medição, mesmo com aceite válido pré-gravado, o aviso indicou medição desativada nos dois idiomas. Não houve painel, tag, cookies novos ou requisições de Analytics. O deploy existente continua a usar esse build padrão.

## Validação da modal — 11/12/2026

No `npm run dev` sem variáveis adicionais e na prévia do build habilitado, o Chromium abriu a modal na primeira visita em 375 × 667 e 1280 × 900. Foram verificados o foco por teclado, Esc, fechamento sem escolha, consulta direta ao aviso, troca de idioma, currículo e reabertura pelo rodapé. Não houve requisições ao Google antes do aceite. Após aceitar, o teste interceptou um `page_view`; após recusar pelo rodapé, verificou a remoção dos cookies. O aviso continuou acessível sem JavaScript, e uma tentativa de aceite com armazenamento bloqueado manteve a medição desligada.
