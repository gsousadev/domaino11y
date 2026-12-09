# Exemplo completo: Pedidos › Checkout

Domínio fictício de um e-commerce, do mapa até a medalha Ouro. Este exemplo é a base da implementação de referência prevista no [roadmap](../comunidade/roadmap.md).

## 1. Mapa

| Domínio | Subdomínio | Tipo | Componentes |
| --- | --- | --- | --- |
| Pedidos | Checkout | core | `checkout-api` (HTTP), `pricing-worker` (fila), gateway de pagamento (externo) |

## 2. Funcionalidades críticas (N2)

| Funcionalidade | Métrica de sucesso | Latência aceitável |
| --- | --- | --- |
| Cálculo do carrinho | % de cálculos sem erro | p90 < 300 ms |
| Autorização de pagamento | % de autorizações respondidas (aprovadas ou recusadas) sem erro técnico | p90 < 2 s |
| Criação do pedido | % de pedidos criados após pagamento aprovado | p90 < 500 ms |

## 3. Indicadores de negócio (N3)

| Indicador | Definição | Fonte |
| --- | --- | --- |
| Conversão do checkout | concluídos / iniciados, por hora | `pedidos.checkout.iniciados`, `pedidos.checkout.concluidos` |
| Taxa de recusa de pagamento | recusados / tentativas | `pedidos.checkout.recusados` |
| Valor transacionado | soma de `pedidos.checkout.valor` | evento `PedidoCriado` |

## 4. Dashboards

| Nome | Tipo | Painéis (resumo) |
| --- | --- | --- |
| `[Do11y][Pedidos][Checkout][N1] Semáforo` | Semáforo | 1 indicador por funcionalidade crítica e 1 por indicador de N3 |
| `[Do11y][Pedidos][Checkout][N1] Saúde técnica` | Troubleshooting | Disponibilidade, throughput, latência, erros 4xx/5xx, banco, fila, gateway |
| `[Do11y][Pedidos][Checkout][N2] Funcionalidades` | Troubleshooting | Sucesso e latência das 3 funcionalidades; lag do `pricing-worker` |
| `[Do11y][Pedidos][Checkout][N3] Negócio` | Negócio | Conversão, recusa, valor, comparação com a semana anterior |

## 5. Alertas e runbooks

| Alerta | Detecção | Runbook |
| --- | --- | --- |
| `[Do11y][Pedidos][Checkout][N1][P1] Taxa de erro 5xx alta` | estático: > 5% por 5 min | R-01 |
| `[Do11y][Pedidos][Checkout][N2][P1] Autorização de pagamento falhando` | estático: sucesso < 95% por 5 min | R-02 |
| `[Do11y][Pedidos][Checkout][N2][P2] Latência da autorização alta` | estático: p90 > 2 s por 10 min | R-03 |
| `[Do11y][Pedidos][Checkout][N3][P2] Conversão abaixo do esperado` | baseline sazonal | R-04 |
| `[Do11y][Pedidos][Checkout][N3][P2] Recusa de pagamento acima do esperado` | baseline sazonal | R-05 |
| `[Do11y][Pedidos][Checkout][N3][P1] Recusa acima de 50% (safety net)` | estático | R-05 |
| `[Do11y][Pedidos][Checkout][N3][P1] Nenhum pedido concluído` | ausência: 0 em 10 min, horário comercial | R-06 |

## 6. Medalhas

| Medalha | O que foi preciso |
| --- | --- |
| Bronze | Mapa + dashboard N1 + R-01 |
| Prata | Funcionalidades críticas + dashboard N2 + R-02 e R-03 |
| Ouro | Métricas N3 a partir de eventos + dashboard N3 + semáforo + R-04 a R-06 + validação com produto |
| Diamante (próximo) | SLO da autorização de pagamento com burn rate; revisão dos runbooks após o primeiro incidente |

## 7. O que este exemplo mostra

- Uma falha silenciosa (gateway aprovando tudo como "recusado" por erro de integração) não aparece no N1 (HTTP 200) nem no N2 (respostas sem erro técnico), mas aparece no N3 (recusa acima do esperado) e é pega pelo safety net.
- Todos os alertas apontam para um painel com a mesma consulta e para um runbook.
