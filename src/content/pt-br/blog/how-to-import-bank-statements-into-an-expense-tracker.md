---
title: "Como importar extratos bancários para um app de controle de gastos"
description: "Use um agente de IA para importar extratos bancários em CSV ou PDF. Veja como revisar duplicidades e transferências e conciliar os saldos."
date: "2026-03-16"
updated: "2026-09-05"
image: "/blog/how-to-import-bank-statements-into-an-expense-tracker-v2.png"
keywords:
  - "importar extrato bancário para um app de controle de gastos"
  - "importar extrato bancário em CSV"
  - "importar extrato bancário em PDF"
  - "leitor de extrato bancário com IA"
  - "conciliação de extratos bancários"
  - "app de controle de gastos sem conexão bancária"
---

Mesmo depois do fechamento, um extrato bancário ou uma fatura de cartão pode trazer lançamentos que você registrou a partir de comprovantes. O pagamento da fatura também pode parecer um gasto novo, mesmo quando as compras já foram registradas semanas antes.

Para **importar extratos bancários para um app de controle de gastos** com segurança, guarde o arquivo original e peça a um agente de IA para preparar uma prévia que você possa conferir. Aprove só as linhas que você entende e depois concilie todas as contas afetadas.

O Nentaf não tem importação direta de CSV ou PDF em um clique e não mantém uma conexão contínua com seu banco. Nesse processo, um agente de IA externo ou um script lê o extrato e acessa o app. Você confere a prévia e decide exatamente o que pode ser gravado.

![Um funcionário do serviço postal confere um lote de encomendas na triagem. Um pacote duplicado está separado dos demais.](/blog/how-to-import-bank-statements-into-an-expense-tracker-v2.png)

## Guarde o extrato original

Mantenha o extrato original intacto. Trabalhe com uma cópia e informe ao agente o caminho exato do arquivo ou indique o anexo. Passe também a conta, a moeda e as datas de início e fim do período fechado.

Sempre que possível, use um arquivo por conta e por período. Se a exportação do banco reunir dois cartões, misturar lançamentos pendentes e efetivados ou incluir períodos sobrepostos, separe esses grupos antes de padronizar os dados. Assim fica mais fácil descobrir de onde veio uma eventual diferença de saldo.

Ao importar um período fechado, use os lançamentos efetivados. O valor, a descrição ou a data de uma transação pendente ainda podem mudar. Acompanhe essas transações em uma lista separada até que sejam efetivadas.

O risco de erro na extração depende do formato. No CSV, os dados já vêm em campos estruturados. Em um PDF, pode ser preciso extrair texto ou ler a imagem do extrato.

- Um CSV estruturado costuma ser o ponto de partida mais simples. Ainda assim, o agente precisa confirmar o delimitador, o formato das datas, o separador decimal, a moeda e se débitos e créditos aparecem em colunas separadas ou em um único campo com sinal.
- Ao extrair texto de um PDF, as descrições podem sair legíveis mesmo quando as colunas perdem o alinhamento. Para localizar cada lançamento no extrato, anote o número da página e a posição do lançamento na sequência ou a referência da linha.
- Um PDF digitalizado ou composto só por imagens exige reconhecimento óptico de caracteres (OCR) ou análise de imagem. Páginas cortadas, texto pouco legível e colunas mescladas podem impedir a extração exata. Se houver dúvida sobre a data, o valor, a moeda ou o saldo, pare e peça um arquivo melhor ou uma confirmação manual.

A qualidade de um **leitor de extrato bancário com IA** depende do arquivo fornecido e do acesso da ferramenta a ele. Mesmo com uma tabela bem formatada, confira se todas as linhas e todos os dígitos foram extraídos corretamente.

## Monte a tabela de revisão com estas colunas

Peça ao agente para montar a prévia antes de gravar qualquer coisa no app. Inclua exatamente uma linha para cada lançamento efetivado do extrato, mesmo se ele já constar no app ou for ficar de fora da importação. Use as colunas abaixo, na ordem indicada.

| Coluna | O que preencher |
|---|---|
| `source_ref` | No CSV, número da linha. No PDF, número da página e posição na sequência de lançamentos ou referência da linha |
| `posted_at` | Data de efetivação, com a hora se a fonte informar esse dado. Inclua o fuso horário só se ele constar na fonte ou se o usuário o confirmar |
| `raw_description` | Texto exatamente como aparece no extrato, sem padronizar o nome do estabelecimento |
| `statement_amount` | Débito, crédito ou valor com sinal, exatamente como aparece no extrato |
| `currency` | Moeda informada na fonte. Se houver apenas um símbolo, confirme a moeda antes de registrá-la |
| `ledger_amount` | Valor ajustado à convenção de sinais do app |
| `target_account` | Conta exata selecionada entre as que já existem no espaço de trabalho |
| `proposed_kind` | Valor exato que o esquema atual permite para esse tipo de movimentação |
| `proposed_category` | Categoria existente com o nome exato ou, em uma transferência, o valor que o esquema atual exige para indicar ausência de categoria |
| `transfer_match` | Conta de contrapartida e referência no extrato, ou `unresolved` |
| `duplicate_candidate` | Lançamento correspondente no app e evidências da correspondência, ou `none found` |
| `uncertainty` | Dúvidas em aberto sobre texto, data, valor, conta, moeda ou classificação |
| `decision` | `insert`, `match existing`, `exclude` ou `needs review` |

Se uma compra já foi registrada a partir de um comprovante, mantenha a linha na tabela com `match existing`. Isso preserva a evidência da correspondência e evita gravar a compra duas vezes.

Mesmo depois que o agente padronizar os campos, mantenha a descrição e o valor originais. Assim você confere rapidamente o extrato se tiver dúvidas sobre a categoria sugerida ou o sinal do valor.

## Conecte o agente e confira os dados do app

Para um agente no terminal ou um script que faz requisições HTTP diretas, comece pela URL de descoberta.

```text
GET https://api.nentaf.com/v1/
```

Siga as instruções retornadas, conclua a autenticação por código enviado por e-mail e guarde a `ApiKey` de longa duração fora da memória do chat. Envie `Authorization: ApiKey <key>` nas requisições autenticadas. O guia de [configuração de agentes de IA](/pt-br/docs/agent-setup/) detalha a sequência completa.

Antes de montar qualquer instrução SQL, peça ao agente para conferir onde vai trabalhar e quais dados já existem.

1. Confirme a conta usada para entrar no Nentaf e qual espaço de trabalho será usado.
2. Selecione o espaço de trabalho desejado ou envie seu ID com a requisição.
3. Consulte `GET /v1/schema` para ver as relações e colunas permitidas no esquema atual.
4. Use `POST /v1/sql/query` para consultar a conta de destino, sua moeda, as categorias existentes e o último saldo conciliado da conta.
5. Consulte os lançamentos existentes no período do extrato e na margem de dias usada para buscar duplicidades antes de propor qualquer gravação.

Monte o script de importação a partir das colunas retornadas pelo esquema atual. A [referência da API](/pt-br/docs/api/) descreve os endpoints e as regras de SQL. Consulte `/v1/schema` para saber exatamente o que o agente pode gravar.

Um cliente compatível com MCP pode usar este endereço.

```text
https://mcp.nentaf.com/mcp
```

Essa conexão usa OAuth no navegador. Reserve a `ApiKey` para a API direta. Solicite `expenses:read` para usar `list_workspaces`, `get_schema` e `sql_query`. Peça o escopo opcional `expenses:write` só quando o cliente estiver pronto para chamar `sql_execute`. O guia do [conector MCP](/pt-br/docs/mcp-connector/) explica como conectar o cliente e como funciona a aprovação.

As duas formas de acesso retornam até 100 linhas por consulta. Na API direta, cada requisição de alteração também pode afetar no máximo 100 linhas. Se o período tiver mais linhas, divida as consultas em intervalos que não se sobreponham, por data ou por referência do extrato. Mostre que cada lançamento efetivado aparece uma única vez na tabela de revisão.

## Limite a busca por duplicidades

Consulte os lançamentos da conta de destino durante todo o período do extrato, mais três dias corridos antes e três depois. Essa margem ajuda a achar registros que já foram importados ou incluídos a partir de comprovantes quando a data da compra difere da data de efetivação. Use o intervalo para levantar possíveis duplicidades e depois confira cada caso.

Um mesmo identificador estável da transação bancária no extrato e no app é um forte indício de duplicidade. Se faltar esse identificador, sinalize uma possível duplicidade quando os lançamentos atenderem a todos os critérios abaixo.

- Mesma conta de destino
- Mesma moeda
- Mesmo valor, incluindo o sinal
- Diferença de até três dias corridos entre as datas

Depois, compare a descrição original, o nome padronizado da contraparte, o texto de referência e os comprovantes disponíveis. Duas compras diferentes podem ter o mesmo valor no mesmo estabelecimento. Peça ao agente que apresente os possíveis duplicados para revisão e aguarde sua decisão antes de excluir, alterar ou pular qualquer linha.

Um [fluxo para digitalizar comprovantes (em inglês)](/blog/ai-receipt-scanner-expense-tracker/) permite verificar os detalhes de cada compra, como estabelecimento, itens, impostos, gorjeta e total. O extrato confirma a movimentação na conta e pode informar os saldos inicial e final. Quando os dois documentos descrevem a mesma compra, associe a linha do extrato ao lançamento existente.

## Use as categorias que já existem no app

Consulte as categorias usadas no espaço de trabalho selecionado e associe os lançamentos do extrato a esses nomes. A descrição do estabelecimento pode sugerir uma categoria. Nomes de intermediadores de pagamento, marketplaces e descrições pouco claras de transferências dão ainda menos informação sobre o tipo de gasto.

Marque as linhas que geram dúvida como `needs review`. Se a classificação estiver incerta, deixe a categoria em aberto. Registre cada dúvida junto à referência da linha no extrato.

Faça a mesma revisão para estornos e reembolsos. Preserve o sinal original e a movimentação na conta e siga o critério de classificação já usado no espaço de trabalho. Um valor positivo, por si só, é insuficiente para classificar o lançamento como receita.

## Registre cada transferência sem duplicar os gastos

Uma transferência interna só altera os saldos das contas. Se você acompanha as duas contas no app, represente as duas movimentações com o vínculo exigido pelo esquema atual. Uma é a saída da conta de origem e a outra é a entrada na conta de destino. Juntas, elas devem deixar o total de gastos inalterado.

- Uma movimentação da conta corrente para a poupança é uma transferência interna quando você acompanha as duas contas.
- Uma compra no cartão de crédito entra como despesa na conta do cartão.
- O pagamento posterior da fatura, da conta corrente para a conta do cartão que você acompanha, entra como transferência. A despesa já foi registrada na compra.
- Uma tarifa bancária informada separadamente entra como despesa, mesmo quando aparece ao lado de uma transferência.
- Em uma transferência entre moedas diferentes, mantenha o valor e a moeda reais de cada movimentação, conforme o extrato da própria conta. Se faltar uma ponta, deixe o valor da conversão em aberto.

Se faltar a conta de contrapartida ou seu extrato, mantenha `transfer_match` como `unresolved`. Deixe essa linha pendente de revisão até esclarecer a outra ponta, sem criar um lançamento correspondente ou aprová-la como despesa comum para fechar o lote. Veja os critérios no guia [Transferência bancária conta como despesa? (em inglês)](/blog/do-bank-transfers-count-as-expenses/).

Defina uma regra explícita para contas que ficam fora do orçamento que você acompanha. Um pagamento entre uma conta acompanhada e outra fora do orçamento pode ser uma compra, a quitação de uma dívida, um aporte em investimento, um reembolso ou outra movimentação. Confira o que ocorreu antes de classificar o lançamento pela palavra “transferência” na descrição do banco.

## Aprove um lote específico

Depois que o agente atribuir uma decisão a cada lançamento efetivado do extrato, incluindo `needs review` quando houver dúvidas, peça uma prévia com os itens abaixo.

- O espaço de trabalho, a conta do extrato, a moeda e o período
- O número de lançamentos efetivados e os totais do extrato em débitos, créditos ou valores com sinal
- As linhas vinculadas a lançamentos já existentes no app
- As linhas excluídas da importação e o motivo de cada exclusão
- As possíveis duplicidades ou transferências ainda sem confirmação
- A instrução SQL exata para um lote pequeno, montada a partir do esquema atual
- A quantidade esperada de linhas afetadas

Você pode usar este modelo de aprovação.

```text
Aprovo apenas o lote [número] da importação do extrato.
Espaço de trabalho: [nome e ID]
Conta do extrato: [nome e ID da conta]
Período: [data inicial até a data final]
Referências aprovadas no extrato: [lista exata]
Quantidade esperada de linhas afetadas: [número]
Execute apenas a instrução SQL exata mostrada na última prévia.
Não altere nenhuma outra linha. Pare depois de consultar e conferir as linhas gravadas.
```

Se o espaço de trabalho, a conta, o SQL, a lista de linhas do extrato ou o efeito esperado mudar, a aprovação perde a validade. Peça uma nova prévia e aprove o lote de novo.

## Grave em lotes pequenos e confira o resultado de cada um

Pela API direta, envie uma instrução aprovada de `INSERT`, `UPDATE` ou `DELETE` por requisição a `POST /v1/sql/execute`. Pelo MCP, use `sql_execute` com `expenses:write`. Uma única inserção pode incluir várias linhas. Escolha um lote pequeno o suficiente para conferir cada linha na tabela de revisão. Comece pelo menor grupo que faça sentido, como as duas pontas de uma transferência ou alguns lançamentos comuns. Só passe para o próximo lote depois de conferir o resultado do anterior, revisar a nova prévia e aprovar o novo lote.

Após cada lote, consulte as mesmas linhas com `/v1/sql/query` ou `sql_query`, mesmo quando a requisição HTTP for bem-sucedida. Compare a conta, a data e hora, o valor com sinal, a moeda, o tipo, a categoria e o vínculo de transferência gravados com a prévia aprovada. Depois, associe cada linha retornada à referência aprovada no extrato.

Separe as correções da importação. Se a consulta mostrar um valor incorreto ou se um lançamento existente precisar de ajuste, prepare um `UPDATE` ou `DELETE` separado, mostre a instrução exata, explique o efeito e peça outra aprovação.

## Concilie todas as contas afetadas pela importação

Se o extrato trouxer os saldos inicial e final, use primeiro a convenção do próprio extrato para débitos, créditos e saldos.

```text
saldo final esperado do extrato = saldo inicial do extrato + soma das movimentações efetivadas no extrato
```

No app, faça a conta a partir do último saldo validado. A data inicial do extrato pode cair em um período que ainda precisa ser conciliado.

```text
saldo esperado no app no ponto de corte = último saldo validado no app
                                         + soma dos lançamentos com sinal após esse saldo até o ponto de corte
```

Adapte a forma como o banco apresenta débitos, créditos ou saldo devedor do cartão à convenção de sinais do app e mostre como fez o ajuste. O saldo esperado no app deve bater com o saldo final do extrato depois desse ajuste. Compare também as referências importadas com a tabela de revisão. Cada lançamento efetivado no extrato deve ter sido inserido, associado a um lançamento existente ou excluído de forma explícita.

Se a importação criou ou vinculou as duas pontas de uma transferência interna, concilie as duas contas afetadas com seus próprios extratos ou saldos validados. O saldo da conta de origem pode bater mesmo que o lançamento na conta de destino seja duplicado ou tenha sido criado sem evidência.

Um CSV com a lista de transações pode vir sem os saldos inicial e final. Nesse caso, use um saldo informado à parte pelo banco em um ponto de corte exato ou um saldo conciliado anteriormente. Sem uma dessas referências, você consegue conferir se todas as linhas foram consideradas e se os totais batem, mas a **conciliação do extrato bancário** fica incompleta.

Pare se alguma conta tiver uma diferença de saldo sem explicação, uma linha do extrato pendente de revisão, um valor ou uma moeda incertos ou uma possível duplicidade ou transferência sem confirmação. Preserve a prévia e investigue a causa. Não crie um lançamento só para fechar o saldo. Veja como investigar no [guia de conciliação do orçamento (em inglês)](/blog/how-to-reconcile-your-budget-with-your-bank-balance/).

## Saiba por onde passam os dados do extrato

O Nentaf é um **app de controle de gastos sem conexão bancária**. O cliente de IA ou o provedor do modelo que você escolher pode processar o CSV ou PDF e os dados financeiros do arquivo fora do seu dispositivo. Confira as condições de tratamento de dados desse provedor e conceda apenas o acesso ao arquivo necessário para a tarefa.

Nesse processo, o agente envia ao Nentaf consultas SQL e alterações estruturadas que você aprovou. O app retorna os dados consultados em linhas estruturadas. O arquivo original do extrato fica fora do Nentaf.

Hospedar o Nentaf por conta própria mantém o app na sua infraestrutura. A ferramenta de OCR, o agente de IA e o provedor do modelo são sistemas separados, cada um com suas próprias condições de acesso aos dados. Se sua prioridade é evitar o acesso contínuo à conta bancária, veja [como funciona um app de orçamento sem conexão bancária (em inglês)](/blog/budget-app-without-bank-linking/) para escolher cada parte do fluxo.

## Um prompt para reutilizar

```text
Importe para o Nentaf o extrato bancário ou a fatura de cartão do período fechado
[datas]. Use o arquivo [caminho do arquivo ou anexo], o espaço de trabalho [nome]
e a conta [nome].

Não grave nada por enquanto. Preserve o arquivo original. Identifique se é um CSV
estruturado, um PDF com texto ou um PDF digitalizado ou composto por imagens. Informe
qualquer limitação na extração. Deixe as transações pendentes de fora. Monte a tabela
de revisão com todas as colunas deste artigo, na mesma ordem. Para cada lançamento
efetivado, preserve a referência no extrato, a descrição original, o valor original,
o valor com o sinal usado no app e qualquer dúvida em aberto.

Para usar HTTP direto, comece em https://api.nentaf.com/v1/, siga as instruções de
descoberta e use a ApiKey de longa duração recebida ou já guardada. Confirme a
conta com /me e verifique qual é o espaço de trabalho correto. Inspecione
/v1/schema e consulte os dados por /v1/sql/query.
Se usar MCP, chame list_workspaces, get_schema e sql_query com expenses:read.
Solicite expenses:write apenas para uma gravação aprovada com sql_execute.

Antes de propor SQL, consulte os lançamentos existentes na conta de destino durante
todo o período, mais três dias corridos antes e três depois. Respeite o limite de
100 linhas de resultado usando intervalos sem sobreposição quando necessário.
Marque possíveis duplicidades e mantenha essas linhas na revisão. Use as categorias
existentes. Trate como transferências os pagamentos de faturas e as demais
movimentações entre contas que acompanho. Vincule as duas movimentações reais
conforme o esquema atual. Se faltar uma contrapartida, deixe a transferência
pendente de revisão.

Mostre a tabela de revisão completa, as contagens de linhas, os totais do extrato, as
evidências de duplicidade, os pares de transferência, as exclusões e tudo o que ainda
estiver em aberto. Depois mostre, para um lote pequeno, a instrução SQL exata montada
a partir do esquema atual e a quantidade esperada de linhas afetadas. Aguarde minha
aprovação específica para esse lote.

Depois da aprovação, execute apenas essa instrução INSERT, UPDATE ou DELETE por
/v1/sql/execute ou sql_execute. Consulte as mesmas linhas de novo e compare com a
prévia aprovada. Concilie cada conta afetada com o saldo final do próprio extrato
ou com um saldo validado em um momento exato. Pare se algum item ficar sem
explicação. Não inclua um lançamento apenas para fechar o saldo.
```

Ao terminar, você tem a evidência original, uma decisão para cada linha do extrato, as alterações aprovadas no app e saldos que consegue explicar.
