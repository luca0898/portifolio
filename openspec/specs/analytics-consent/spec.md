# analytics-consent Specification

## Purpose

Dar ao visitante controle sobre a medição de audiência do portfólio e impedir o envio de telemetria de Analytics sem consentimento válido.

## Requirements

### Requirement: Escolha informada para medição de audiência
Quando a medição estiver habilitada no build, o site SHALL explicar a finalidade da medição pelo Google Analytics, oferecer opções explícitas de aceitação e recusa com destaque equivalente e disponibilizar um link para o aviso de privacidade antes da escolha. A escolha não SHALL ser condição de acesso ao portfólio.

#### Scenario: Primeira visita
- **WHEN** um visitante com JavaScript habilitado acessa uma versão com a medição habilitada e não tem preferência válida
- **THEN** abre uma modal com as opções de aceitar e recusar sem seleção prévia; fechar a modal ou consultar o aviso permite continuar sem registrar uma decisão.

#### Scenario: Uso sem consentimento
- **WHEN** o visitante recusa a medição ou continua navegando sem decidir
- **THEN** continua tendo acesso ao conteúdo, à navegação, ao seletor de idioma e ao currículo nas condições em que essas funções normalmente operam.

### Requirement: Analytics bloqueado até aceite válido
O site SHALL carregar a Google tag, gravar cookies de Analytics e enviar eventos de medição apenas quando a medição estiver habilitada no build e houver aceite explícito válido. O aceite SHALL se limitar à análise de audiência, sem ativar publicidade, remarketing ou personalização de anúncios.

#### Scenario: Medição desativada no build publicável
- **WHEN** o visitante acessa uma versão em que a medição está desativada, mesmo que tenha um aceite válido armazenado
- **THEN** o site não solicita consentimento, não carrega a Google tag, não grava cookies de Analytics e não envia requisições de Analytics, inclusive sinais sem cookies.

#### Scenario: Visita sem autorização
- **WHEN** não há aceite válido, inclusive após recusa ou com JavaScript desabilitado
- **THEN** a tag não é carregada, não são realizadas requisições de Analytics, inclusive sinais sem cookies, e nenhum cookie de Analytics novo é gravado.

#### Scenario: Aceite explícito
- **WHEN** a medição está habilitada, o visitante aceita e a escolha pode ser registrada
- **THEN** a tag pode ser inicializada uma única vez por carregamento, somente para medição de audiência, sem reenviar interações anteriores ao aceite.

### Requirement: Condições para habilitar a medição em publicação
O build SHALL manter a medição desativada por padrão. A medição só SHALL ser habilitada explicitamente para publicação após o registro das confirmações do responsável sobre a configuração efetiva do GA4, os destinos vinculados e a forma de demonstrar o consentimento.

#### Scenario: Confirmações pendentes
- **WHEN** o build é preparado para publicação e alguma dessas confirmações ainda está pendente
- **THEN** o artefato publicável mantém a medição desativada.

### Requirement: Persistência e validade da escolha
Quando a medição estiver habilitada no build, o site SHALL lembrar a aceitação ou recusa no mesmo navegador, quando houver suporte ao armazenamento. Preferências ausentes, inválidas, expiradas, de versão incompatível ou que não possam ser lidas ou registradas SHALL manter a medição bloqueada. O site SHALL reavaliar a validade no vencimento com a página aberta, quando a aba voltar a ficar visível e ao restaurar a página do histórico.

#### Scenario: Retorno com escolha válida
- **WHEN** o visitante recarrega ou retorna a uma versão com a medição habilitada, no mesmo navegador, com uma escolha válida
- **THEN** a escolha é aplicada sem solicitar nova decisão, e a tag só é carregada se a escolha armazenada for de aceitação.

#### Scenario: Escolha não pode ser reutilizada
- **WHEN** o visitante abre uma versão com a medição habilitada e o registro está ausente, inválido, expirado ou é incompatível com a versão atual da finalidade ou do aviso
- **THEN** a medição permanece bloqueada e o visitante com JavaScript habilitado pode fazer uma nova escolha.

#### Scenario: Aceite vence com a tag ativa
- **WHEN** o aceite vence enquanto a página está aberta e a tag está ativa
- **THEN** o site interrompe novos envios sem recarga, permite uma nova escolha e só retoma a coleta após um novo aceite válido.

#### Scenario: Retorno à página após o vencimento
- **WHEN** o visitante volta a uma aba que estava em segundo plano ou restaura a página do histórico após o aceite vencer
- **THEN** o site revalida o aceite e mantém a coleta bloqueada até um novo aceite válido, sem exigir recarga.

#### Scenario: Armazenamento bloqueado
- **WHEN** o visitante tenta aceitar a medição e o navegador impede o registro da preferência
- **THEN** o site informa que a escolha não pôde ser salva e mantém a tag bloqueada.

#### Scenario: Inicialização com armazenamento local indisponível
- **WHEN** em uma versão com a medição habilitada, o JavaScript está disponível, mas o navegador impede a leitura ou gravação das preferências no armazenamento local
- **THEN** o painel de consentimento, os controles de privacidade, o menu móvel e o currículo continuam funcionais; o aviso fica disponível em português se não for possível restaurar o idioma, e o Analytics fica bloqueado se a preferência de medição não puder ser lida ou registrada.

### Requirement: Alteração e retirada do consentimento
Quando a medição estiver habilitada, o site SHALL oferecer no rodapé um controle acessível por teclado para consultar e alterar a escolha. Ao retirar o consentimento, o site SHALL interromper novos envios na página, remover os cookies de Analytics sob seu controle e respeitar a recusa nas visitas seguintes, quando o armazenamento estiver disponível.

#### Scenario: Retirada após a tag carregar
- **WHEN** o visitante retira o aceite com a página aberta
- **THEN** a página interrompe novos envios de Analytics sem depender de recarga, remove os cookies de Analytics sob controle do site e aplica a recusa ao recarregar.

#### Scenario: Retirada com outra aba do site aberta
- **WHEN** o visitante registra uma recusa após ter aceitado a medição e outra aba da mesma origem recebe a alteração do armazenamento
- **THEN** a outra aba passa a bloquear novos envios de Analytics.

#### Scenario: Aceite após recusa
- **WHEN** o visitante reabre as preferências no rodapé e aceita a medição após uma recusa
- **THEN** a medição pode ser ativada a partir do novo aceite válido.
