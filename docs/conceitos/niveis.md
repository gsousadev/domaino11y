# Níveis de observabilidade

Cada subdomínio é observado em três níveis. Os níveis respondem a perguntas diferentes e servem a públicos diferentes.

| Nível | Foco | Pergunta | Exemplos de métricas | Público principal |
| --- | --- | --- | --- | --- |
| **N1 · Técnico** | Visão técnica unificada dos componentes do subdomínio | Está de pé e saudável? | Disponibilidade, throughput, latência (p50, p90, p99), taxa de erro (4xx, 5xx), saturação | Time dono, plantão |
| **N2 · Funcionalidade** | Funcionalidades críticas (*key requests*, casos de uso) | As capacidades funcionam? | Taxa de sucesso por endpoint ou caso de uso, latência por operação, taxa de acerto de cache, lag de consumidores | Time dono, times vizinhos |
| **N3 · Negócio** | Métricas personalizadas do domínio | O domínio está entregando valor? | Conversão, etapas do funil, volume transacionado, cadastros iniciados e concluídos, taxas de aprovação e rejeição | Produto, operações, liderança |

## N1 · Técnico

Visão consolidada da saúde de todos os componentes do subdomínio. Conteúdo mínimo:

- Disponibilidade.
- Throughput total.
- Tempo de resposta nos percentis relevantes.
- Taxa de erros, separando 4xx, 5xx e casos especiais (como 404 em massa).
- Saúde de dependências críticas (banco, cache, filas, terceiros).

N1 é o primeiro passo de qualquer time e a base da medalha Bronze.

## N2 · Funcionalidade

Foco técnico nas funcionalidades que importam. Em vez de "o serviço está bem?", responde "a autorização de pagamento está funcionando?".

- Escolha as funcionalidades críticas a partir do design doc (o que, se parar, gera incidente?).
- Uma métrica de sucesso e uma de latência por funcionalidade, no mínimo.
- Para fluxos assíncronos: lag, idade da mensagem mais antiga, taxa de reprocessamento e DLQ.

## N3 · Negócio

Métricas personalizadas que mostram se o domínio entrega valor. Normalmente vêm de eventos de domínio ou de contadores instrumentados no código.

- Devem ser reconhecíveis por produto sem tradução.
- Costumam ter sazonalidade forte (hora do dia, dia da semana, campanhas): alertas de N3 normalmente usam baseline sazonal, ver [alertas](../guias/alertas.md).
- Detectam falhas silenciosas: tudo verde no N1 e no N2 e, ainda assim, ninguém conclui o checkout.

## Dashboard de negócio como artefato independente

O N3 técnico (do time) e a visão de negócio (de produto e liderança) têm públicos e ritmos diferentes. Por isso o framework prevê o **dashboard de negócio** (`[BIZ]`) como artefato independente, que agrega métricas de N3 de um ou mais subdomínios numa leitura executiva. Decisão e alternativas em [RFC 0001](../comunidade/rfcs/0001-dashboard-de-negocio-independente.md).

## Níveis não são maturidade

Os níveis dizem **o que** se observa; a [maturidade](./maturidade.md) diz **quão bem** o time faz isso. Um time pode ter N3 mal feito (medalha baixa) ou N1 e N2 impecáveis com alertas e runbooks (medalha melhor). A maturidade cobra os níveis progressivamente.
