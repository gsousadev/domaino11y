# Refinamento de negócio: mapeando as métricas N3

O N3 é o nível que mais depende de gente fora da engenharia. N1 e N2 saem de convenções técnicas: toda API tem latência e taxa de erro. Já "o checkout está entregando valor?" só tem resposta se alguém disser **o que é valor** para aquele subdomínio. Essa conversa precisa acontecer antes do código, e precisa ter produto e engenharia na mesma sala.

## Quando fazer

- **Na descoberta ou no refinamento de cada épico ou funcionalidade nova** que toca um subdomínio *core*. É o caso padrão.
- **Ao adotar o framework num subdomínio que já existe**, como uma oficina única para montar o primeiro mapa (ver [estratégia de adoção](../conceitos/adocao.md)).
- **Depois de um incidente que ninguém detectou**, quando o N1 e o N2 estavam verdes e o cliente sentiu.

Uma funcionalidade pode não mudar nenhum indicador (refatoração, ajuste interno). Nesse caso, registre isso e siga em frente. O objetivo é a pergunta ser feita, não criar métrica por obrigação.

## Quem participa

| Papel | O que traz |
| --- | --- |
| Produto | O objetivo da funcionalidade, as hipóteses, como o sucesso é medido hoje (ou não é) |
| Engenharia | Onde os fatos acontecem no sistema, o que já é emitido, o custo de instrumentar |
| Quem decide com o dado | Operações, atendimento, dados, negócio: quem vai olhar o número e agir |
| Design (quando houver) | As etapas da jornada do cliente, onde ele desiste |

O que importa é ter pelo menos uma pessoa de cada lado: quem conhece o negócio e quem conhece o sistema. Um mapa feito só por um dos lados volta a ser o anti-padrão "N3 pensado só pelo tech" (ou, no sentido inverso, um pedido de métrica que o sistema não tem como produzir).

## O roteiro

Uma sessão de 30 a 60 minutos, com o mapa sendo preenchido ao vivo.

1. **Objetivo.** O que esta funcionalidade deve mudar para o cliente ou para o negócio? Uma frase.
2. **Perguntas de negócio.** Que perguntas alguém vai fazer na semana depois do lançamento? ("Quantos clientes completam o novo fluxo?", "O novo meio de pagamento canibaliza o antigo?")
3. **Jornada.** Quais são as etapas do fluxo, e em quais o cliente pode desistir ou falhar? Cada etapa candidata a funil vira um evento de domínio.
4. **Indicadores.** Para cada pergunta, qual número responde? Com numerador, denominador e janela.
5. **Decisão.** Se o número cair pela metade amanhã, o que alguém faz? Se ninguém faz nada, o indicador sai do mapa.
6. **Sazonalidade e referência.** Qual é o comportamento normal? Hora do dia, dia da semana, campanhas. Existe um valor de hoje para comparar?
7. **Alerta ou acompanhamento.** O indicador precisa acordar alguém (alerta) ou basta ser lido na rotina (dashboard)? Ver [alertas](../guias/alertas.md).
8. **Nomes.** Os nomes estão na linguagem ubíqua, do jeito que produto fala?

## O mapa de métricas N3

O resultado da sessão é uma tabela, versionada junto com a funcionalidade (no épico, no design doc do subdomínio ou em ambos). É a entrada do [refinamento técnico](./refinamento-tecnico.md).

```markdown
## Mapa de métricas N3: <funcionalidade>

- Subdomínio: <Domínio › Subdomínio>
- Objetivo: <uma frase>
- Participantes: <produto, engenharia, quem decide>
- Revisão da métrica: <data, de 2 a 4 semanas após o deploy>

| Pergunta de negócio | Indicador | Definição | Evento de domínio | Dimensões | Comportamento normal | Decisão que habilita | Alerta? |
| --- | --- | --- | --- | --- | --- | --- | --- |
```

| Coluna | Regra |
| --- | --- |
| Pergunta de negócio | Escrita como produto perguntaria. Toda linha nasce de uma pergunta. |
| Indicador | Nome na linguagem ubíqua. Vira o título do painel. |
| Definição | Numerador, denominador e janela. "Conversão" sem definição não entra. |
| Evento de domínio | O fato do domínio que alimenta a métrica (`PedidoCriado`), não o endpoint. |
| Dimensões | Poucos valores (canal, meio de pagamento). IDs nunca: ver [cardinalidade](../guias/telemetria.md). |
| Comportamento normal | Sazonalidade e faixa esperada. Base do baseline do alerta. |
| Decisão que habilita | O que alguém faz quando o número muda. Sem decisão, a linha sai. |
| Alerta? | Não, P1, P2 ou P3 ([severidade](../guias/alertas.md)). |

## Exemplo: parcelamento no Checkout

Funcionalidade fictícia no subdomínio do [exemplo completo](../comecando/exemplo.md): oferecer parcelamento no cartão.

- **Subdomínio:** Pedidos › Checkout
- **Objetivo:** aumentar a conversão de carrinhos de valor alto sem aumentar a recusa de pagamento.

| Pergunta de negócio | Indicador | Definição | Evento de domínio | Dimensões | Comportamento normal | Decisão que habilita | Alerta? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Os clientes estão usando o parcelamento? | Adesão ao parcelamento | pedidos parcelados / pedidos com cartão, por dia | `PedidoCriado` (com `parcelas`) | `faixa_valor` | Sem referência; primeira leitura define | Rever a exibição da opção se a adesão for baixa | Não |
| O parcelamento aumenta a conversão dos carrinhos altos? | Conversão por faixa de valor | concluídos / iniciados, por hora, por faixa | `CheckoutIniciado`, `PedidoCriado` | `faixa_valor`, `canal` | Sazonal por hora e dia; comparar com a semana anterior | Manter, ajustar ou desligar a funcionalidade | P2 (baseline) |
| O parcelamento aumenta a recusa? | Recusa de pagamento parcelado | recusados / tentativas parceladas | `PagamentoRecusado` (com `parcelas`, `motivo`) | `motivo` | Próxima da recusa à vista | Acionar o time e o gateway se divergir | P2 (baseline) + P1 (safety net) |

Repare no que **não** entrou: "quantidade de chamadas ao endpoint de simulação de parcelas". É uma métrica útil, mas de N2 (a funcionalidade funciona?), e não responde a nenhuma pergunta de negócio.

## Sinais de que o mapa está bom

- Produto consegue ler o mapa sem tradução.
- Toda linha tem uma decisão.
- Há pelo menos uma métrica que detecta falha silenciosa: o N1 e o N2 podem estar verdes enquanto ela cai.
- O mapa cabe numa tela. Mais de 5 ou 6 indicadores por funcionalidade costuma ser lista de desejos.
