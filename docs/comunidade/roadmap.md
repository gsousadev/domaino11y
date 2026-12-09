# Roadmap

| Versão | Escopo | Peça |
| --- | --- | --- |
| **v0** | Conceito, convenções e documentação do framework e do Scorecard (este repositório) | Framework, Scorecard |
| **v0.1** | Implementação de referência: serviço TypeScript (Fastify) do [exemplo de Checkout](../comecando/exemplo.md), instrumentado com OpenTelemetry; Prometheus, Tempo e Grafana via docker compose; dashboards N1/N2/N3, alertas e runbooks versionados como código; GitHub Actions com lint, testes e o validador de taxonomia (Scorecard S1), que falha PRs que quebram as convenções | Framework, Scorecard |
| **v0.2** | Agente de IA que gera dashboards e alertas a partir da descrição do domínio (design doc); o CI valida a saída; o próprio agente é observado com traces de ponta a ponta | Framework |
| **v0.3** | Scorecard S2 e S3: conectores Grafana e Git, regras de conformidade, medalhas e relatório | Scorecard |
| **v0.4** | Scorecard S4 e S5: indicadores de eficiência, dashboard do Scorecard, comentário em PR | Scorecard |
| **futuro** | Módulo Metrics: catálogo de métricas técnicas e de negócio por domínio; conectores para outros backends | Ecossistema |

Princípio que guia a v0.2: **a IA gera, o pipeline audita, a observabilidade prova.**

## Decisões em aberto

- Licença.
- Idioma da documentação (hoje pt-BR; avaliar versão em inglês).
- Nome definitivo do Scorecard.
- Domínio do exemplo de referência (hoje: Pedidos › Checkout de um e-commerce fictício).
