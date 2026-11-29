---
title: Política de privacidade
description: Política de privacidade do Nentaf.
slug: privacy
sections:
  - type: legal_page
    lastUpdated: novembro de 2026
---
## O que coletamos

Quando você usa a versão na nuvem, armazenamos os dados financeiros que você insere (transações, orçamentos e nomes de contas) e seu endereço de e-mail para autenticação. Instâncias com hospedagem própria não nos enviam dados.

## Operadora do serviço

A SAMO DANNI EOOD (VAT: BG207395566) opera o serviço hospedado do Nentaf. Kirill Markin criou o Nentaf. O site pessoal do criador, [kirill-markin.com](https://kirill-markin.com/), também está ligado a esse conjunto de produtos.

Esta política se aplica ao site, ao app, à API e ao serviço MCP remoto que hospedamos. As instâncias com hospedagem própria continuam sob o controle de quem as opera.

## Como usamos seus dados

Usamos seus dados financeiros exclusivamente para prestar o serviço. Não vendemos esses dados nem os usamos para publicidade. Só os compartilhamos com um cliente de terceiros quando você instrui o serviço a fazer isso, por exemplo, ao autorizar uma conexão MCP. Isolamos cada espaço de trabalho com a segurança em nível de linha do Postgres.

## MCP e clientes de IA de terceiros

Quando você conecta um cliente de IA ao serviço MCP hospedado, o Nentaf processa a solicitação de autorização OAuth, a ferramenta solicitada e seus argumentos, o espaço de trabalho selecionado e os registros financeiros necessários para responder à consulta ou aplicar a alteração aprovada. O serviço grava as alterações feitas via MCP nos mesmos dados financeiros hospedados que o app web usa.

O serviço armazena o nome e as URLs de redirecionamento do cliente registrado, os metadados da conexão e dos escopos, as datas e os horários de criação, atividade e revogação e os hashes unidirecionais dos códigos de autorização OAuth e dos tokens de acesso e de atualização. O serviço armazena somente os hashes dos tokens OAuth. O serviço MCP não salva a conversa do cliente de IA como uma conversa no app, embora receba cada chamada de ferramenta e devolva o resultado solicitado.

O cliente de IA é um terceiro independente e pode processar ou reter prompts, argumentos das ferramentas e dados financeiros retornados, de acordo com seus próprios termos e política de privacidade. Consulte a política do cliente antes de conectá-lo. Você pode revogar uma conexão MCP a qualquer momento em **Configurações > Acesso de agentes e programas**. Consulte a seção “Exclusão de dados” abaixo para saber como solicitar a exclusão da sua conta no serviço hospedado.

## Armazenamento de dados

Os dados na nuvem ficam no AWS RDS (Postgres), na região eu-central-1, com backups automáticos diários. Os dados são criptografados em repouso e em trânsito.

## Cookies

Usamos um cookie `session` para autenticação (HttpOnly, Secure, SameSite=Lax). Não usamos cookies de rastreamento nem ferramentas de análise de terceiros. Para a análise do nosso próprio site, guardamos suas preferências e, quando permitido, um token do identificador de visitante no armazenamento local do navegador.

## Análise do site

Usamos nossa própria ferramenta de análise no nentaf.com para entender como as pessoas encontram e usam o site e para melhorar as páginas e a navegação.

Quando a análise do site está ativada no seu navegador, registramos visualizações de determinadas páginas públicas, um sinal de que uma página ficou visível por pelo menos 10 segundos no total e você interagiu com ela, e cliques em alguns links, como o que abre o aplicativo. Cada evento inclui o horário e um ID predefinido da página. Os cliques também incluem um ID predefinido do link. Nas visualizações de página, registramos o idioma da página, a categoria geral do dispositivo e como você chegou até a página, por exemplo, por meio de uma busca. Se reconhecermos o site de origem em uma lista fixa, também registramos o nome dele.

As solicitações de análise excluem cookies de login, atividades no app Nentaf, dados da conta, dados financeiros, texto que você insere, URLs completas, incluindo as das páginas de origem, e parâmetros de URL.

Quando a análise está ativada, estimamos o país da sua conexão para decidir se precisamos pedir seu consentimento. No Espaço Econômico Europeu (EEE), no Reino Unido, em Åland, na Guiana Francesa, em Guadalupe, na Martinica, na parte francesa de São Martinho, na Reunião e em Mayotte, usamos um identificador de visitante persistente somente com seu consentimento. O mesmo vale quando não conseguimos identificar o país. Nesses casos, exibimos um aviso de consentimento se você ainda não tiver feito uma escolha. Nos demais países que conseguimos identificar, atribuímos automaticamente um identificador próprio se suas configurações de análise permitirem e você não tiver recusado.

O identificador é gerado aleatoriamente e ajuda a reconhecer novas visitas pelo mesmo navegador. Guardamos seu token no armazenamento local do navegador (`localStorage`). Cada token é válido por 90 dias. Também podemos associar algumas interações e cliques à visualização da página correspondente.

Para eventos coletados sem um identificador persistente, inclusive enquanto você decide ou depois de recusar o identificador, nosso serviço pode gerar um pseudônimo temporário com base no endereço IP da conexão observado por uma fonte confiável e no agente de usuário do navegador, desde que os dois dados possam ser usados. O pseudônimo só permite associar atividades dentro do mesmo dia do calendário em UTC. Usamos uma nova chave aleatória a cada dia e a excluímos pouco depois do fim daquele dia. Depois disso, não conseguimos mais gerar o pseudônimo daquele dia a partir do endereço IP e do agente de usuário. Eventos que já foram registrados no mesmo dia podem continuar com o mesmo pseudônimo. O endereço IP e o agente de usuário originais não ficam armazenados nos dados de análise.

Você pode recusar o identificador no aviso. Para retirar a permissão e remover um token salvo, desative **Permitir um identificador de visitante** em **Configurações de análise**, no fim desta página ou no rodapé. Para interromper todas as solicitações de análise deste navegador, desative **Análise do site**. Um token que ainda estiver permitido permanece no armazenamento local. Depois de expirar, ele não pode mais ser usado. Suas escolhas ficam salvas neste navegador. Ao detectar Controle Global de Privacidade (GPC) ou Não Rastrear (DNT), interrompemos as solicitações de análise, removemos o token salvo e apagamos qualquer permissão anterior. Se você já tiver recusado o identificador, mantemos essa escolha.

Os registros individuais de eventos no banco de dados ativo de análise podem ser excluídos a partir de 90 dias. A limpeza é programada para rodar a cada cinco minutos. Quando é concluída com sucesso, ela remove em lotes os registros que atingiram esse prazo. A fila criptografada de processamento é configurada para reter mensagens por um dia, e a fila criptografada de mensagens com falha, por três dias. Os backups do RDS têm retenção de sete dias, e as cópias diárias do AWS Backup, de 35 dias.

Para perguntas ou solicitações sobre a análise do site, entre em contato com o [Suporte](/pt-br/support/). O processo de exclusão de conta no app, descrito abaixo, abrange os dados da conta hospedada.

## Exclusão de dados

Você pode solicitar a exclusão da sua conta no serviço hospedado nas Configurações do app. Ao aceitar a solicitação, removemos sua conta e seus registros privados do banco de dados de produção e excluímos os espaços de trabalho dos quais você é o único membro. Após aceitar a solicitação, removemos separadamente a identidade que você usa para entrar e os arquivos de chat armazenados.

Os espaços de trabalho compartilhados mantêm seus registros financeiros e links públicos, e os demais membros continuam com acesso. Se um espaço de trabalho do qual você é o único membro contiver dados privados de outra conta ou configurações de compartilhamento mensal ainda vinculadas a outra conta, mesmo que o compartilhamento esteja desativado, entre em contato com a equipe de suporte para que ela analise sua solicitação de exclusão.

Os backups de rotina do banco de dados podem manter cópias dos dados por até 35 dias. Outros backups, logs de serviço e auditoria e cópias mantidas por terceiros seguem prazos de retenção próprios. Em instâncias com hospedagem própria, você controla diretamente o banco de dados.

## Código aberto

Todo o código-fonte é aberto. Você pode auditar exatamente o que o app faz com seus dados.
