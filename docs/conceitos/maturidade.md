# Maturidade

A maturidade é **gamificada por medalhas**. Ela dá aos times um caminho incremental e uma linguagem para conversar com a liderança sobre onde estão e aonde querem chegar.

> Os critérios abaixo são uma proposta inicial. A evolução deles acontece por [RFC](../comunidade/rfcs/index.md).

## Medalhas

| Medalha | Ideia central | Critérios (por subdomínio) |
| --- | --- | --- |
| 🥉 **Bronze** | "Sabemos se está de pé." | Subdomínio mapeado no design doc · dashboard N1 seguindo a taxonomia · ao menos um alerta N1 com runbook · artefatos versionados como código |
| 🥈 **Prata** | "Sabemos se funciona." | Bronze · funcionalidades críticas identificadas · dashboard N2 · alertas N2 com runbooks · todo alerta usa a consulta de um painel · severidades definidas |
| 🥇 **Ouro** | "Sabemos se entrega valor." | Prata · métricas N3 instrumentadas a partir de eventos de domínio · alertas N3 (baseline sazonal + safety net) · dashboard semáforo · produto reconhece e usa o dashboard |
| 💎 **Diamante** | "Melhoramos com o que observamos." | Ouro · SLOs nas funcionalidades críticas com alertas de burn rate · runbooks revisados após incidentes · Scorecard sem violações há um ciclo · contribuição de volta ao framework (RFC, template, exemplo) |

## Regras

- **Medalha é por subdomínio**, não por time. O time é a média (ou a pior medalha dos subdomínios *core*, a definir por cada organização).
- **Critério verificável por ferramenta sempre que possível.** O [Scorecard](../scorecard/index.md) calcula as medalhas automaticamente; critérios humanos ("produto usa o dashboard") são declarados no design doc e revisados periodicamente.
- **Medalha pode cair.** Se um alerta perde o runbook ou um dashboard sai da taxonomia, a medalha volta.
- **Não é ranking de punição.** O objetivo é dar caminho, não expor times. Compare o time com ele mesmo ao longo do tempo.

## Por que gamificar

- Dá um próximo passo concreto, o que combate a paralisia de "observabilidade é coisa demais".
- Cria uma linguagem simples para a liderança ("80% dos subdomínios core estão em Prata").
- Torna visível o esforço de times que já fazem bem, o que alimenta a adoção por exemplo, e não por mandato.
