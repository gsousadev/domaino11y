# Telemetria com OpenTelemetry

O framework é neutro de fornecedor, e a forma mais simples de manter essa neutralidade é instrumentar com [OpenTelemetry](https://opentelemetry.io/) seguindo as [Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/).

## Regras

1. **Use as semantic conventions estáveis** para HTTP, RPC, mensageria e banco. Não invente `http_requests_total_custom` quando `http.server.request.duration` existe.
2. **Atributos de domínio** em todos os sinais, para que métricas, traces e logs possam ser agrupados pela linguagem ubíqua.
3. **Métricas de negócio (N3) com namespace próprio** do domínio.
4. **Batch jobs** têm convenções próprias, porque as semantic conventions ainda não os cobrem bem.
5. **Cardinalidade sob controle:** atributos de domínio têm poucos valores; IDs de cliente e de pedido nunca viram atributo de métrica.

## Atributos de domínio (resource attributes)

| Atributo | Exemplo | Observação |
| --- | --- | --- |
| `do11y.bu` | `varejo` | Opcional, em organizações com várias unidades de negócio |
| `do11y.domain` | `pedidos` | Obrigatório |
| `do11y.subdomain` | `checkout` | Obrigatório quando o serviço atende um só subdomínio |
| `do11y.team` | `squad-checkout` | Dono do serviço |

Quando um serviço atende a vários subdomínios, `do11y.subdomain` vai como atributo do span ou do ponto de métrica da operação, e não do resource.

> O prefixo `do11y.*` é o padrão de referência. Uma organização pode trocar por um prefixo próprio (por exemplo `acme.*`) desde que o registre no design doc e no Scorecard.

## Métricas de negócio (N3)

Nome: `<domínio>.<subdomínio>.<evento_ou_indicador>`, seguindo o estilo das semantic conventions (minúsculas, pontos como separador, unidade no metadado).

| Métrica | Tipo | Atributos |
| --- | --- | --- |
| `pedidos.checkout.iniciados` | counter | `canal` |
| `pedidos.checkout.concluidos` | counter | `canal`, `meio_pagamento` |
| `pedidos.checkout.recusados` | counter | `canal`, `motivo` |
| `pedidos.checkout.valor` | histogram (unidade: moeda) | `canal` |

Emitir a partir dos **eventos de domínio** (`PedidoCriado`, `PagamentoAutorizado`) mantém o N3 alinhado ao modelo.

## Batch jobs

| Métrica | Tipo | Descrição |
| --- | --- | --- |
| `do11y.batch.executions` | counter | Execuções, com atributo `status` (`success`, `failure`) |
| `do11y.batch.duration` | histogram (s) | Duração de cada execução |
| `do11y.batch.items` | counter | Itens processados, com `status` |
| `do11y.batch.last_success` | gauge (timestamp) | Última execução com sucesso; base para alerta de ausência |

Atributo obrigatório: `do11y.batch.job` (nome do job na linguagem do domínio).

## Limitações conhecidas

- Alguns backends tratam histogramas OTel (especialmente os exponenciais) de forma parcial. Documente no design doc como os percentis são calculados no backend escolhido.
- Conversão de nomes (pontos para *underscores*, sufixos de unidade) varia por backend; o validador deve comparar o nome lógico, não o nome final.
