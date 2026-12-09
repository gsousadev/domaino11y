# Pilares

O framework não é sobre dashboards de semáforo. É sobre o uso equilibrado de três pilares, que nascem e evoluem juntos.

| Pilar | Propósito | Sem ele |
| --- | --- | --- |
| **Dashboard** | Ver o problema | Alertas disparam sem contexto; ninguém sabe onde olhar |
| **Alerta** | Ser acionado quando importa | O dashboard só serve se alguém estiver olhando na hora certa |
| **Runbook** | Saber agir | O alerta acorda alguém que não sabe o que fazer; o MTTR depende de quem está de plantão |

> Um dashboard sem alerta e sem runbook é decoração.

## Dashboards

Visualizações que mostram o estado do sistema rápido e num lugar só. O semáforo (verde, amarelo, vermelho) continua útil em alguns contextos, como telões de operação, mas é só uma das representações possíveis.

Um bom dashboard:

- Consolida as métricas críticas numa visão única.
- Permite identificar o problema sem navegação extensa.
- Permite correlacionar tipos de dados diferentes (métricas, logs, traces, eventos de deploy).

Detalhes em [dashboards](../guias/dashboards.md).

## Alertas

Notificações proativas sobre desvios e anomalias **persistentes**. Regra central: **o alerta usa a mesma consulta do painel do dashboard** que mostra o problema. Quem recebe o alerta abre o dashboard e vê exatamente o que disparou.

Detalhes em [alertas](../guias/alertas.md).

## Runbooks

Documentação estruturada para resolver o problema com assertividade. Todo runbook tem:

- Contexto do problema.
- Procedimentos de diagnóstico.
- Ações de correção.
- Escalonamento.

Detalhes em [runbooks](../guias/runbooks.md).

## Como os pilares se ligam

```mermaid
flowchart LR
    Q[(Consulta)] --> P[Painel do dashboard]
    Q --> A[Alerta]
    A -->|link| P
    A -->|link| R[Runbook]
    R -->|link| P
```

Os três artefatos compartilham o mesmo nome base na [taxonomia](../referencia/taxonomia.md), e cada alerta aponta para o dashboard e o runbook. O [Scorecard](../scorecard/index.md) verifica essas ligações.
