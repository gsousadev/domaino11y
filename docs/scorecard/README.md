# Do11y Scorecard

> Status: conceito. Este documento descreve o que a ferramenta deve fazer e uma arquitetura proposta. Nada foi implementado ainda.

O Scorecard mede **o uso e a eficiência da adoção** do Do11y Framework dentro dos times e da organização. Ele responde a três perguntas:

1. **Quem adotou o quê?** (cobertura e conformidade)
2. **Quão bem?** (maturidade, por medalha)
3. **Está valendo a pena?** (eficiência: efeito em incidentes e no custo de construir observabilidade)

## Por que uma ferramenta

Sem medição, a conversa sobre adoção é opinião ("acho que a maioria dos times usa"). Com o Scorecard, ela vira dado: quantos subdomínios estão cobertos, quais artefatos quebram a taxonomia, quais alertas não têm runbook, quais times subiram de medalha no trimestre.

A ideia nasce de uma necessidade prática: provar adoção em dezenas de times sem auditar dashboard por dashboard à mão. Lendo os artefatos via API dos backends e checando a taxonomia e o conteúdo, a medição fica automática, repetível e barata.

## O que mede

### 1. Descoberta e cobertura

- Lista todos os artefatos com o prefixo `[Do11y]` nos backends (dashboards, alertas, SLOs) e nos repositórios (runbooks, design docs, artefatos como código).
- Monta o inventário por BU, domínio, subdomínio, nível e time.
- Compara com o catálogo de domínios (design docs ou um catálogo de serviços) para achar **subdomínios sem cobertura** e **artefatos órfãos** (domínio que não existe mais).

### 2. Conformidade

| Regra | Exemplo de violação |
| --- | --- |
| Nome segue a [taxonomia](../framework/taxonomia.md) | `Dashboard checkout novo` |
| Tags espelham o nome | Nome diz `[Checkout]`, tag diz `checkout-api` |
| Alerta tem runbook ligado | Link ausente ou quebrado |
| Alerta tem painel com a mesma consulta | Consulta do alerta não aparece em nenhum painel |
| Runbook tem as seções obrigatórias | Sem "Diagnóstico" ou sem "Escalonamento" |
| Dashboard tem o conteúdo mínimo do nível | N1 sem taxa de erro |
| Severidade definida | Alerta sem `[P1]`/`[P2]`/`[P3]` |

### 3. Maturidade

Calcula a [medalha](../framework/maturidade.md) de cada subdomínio a partir das regras verificáveis e dos critérios declarados no [design doc](../framework/design-doc.md). Mostra a evolução no tempo e o que falta para a próxima medalha.

### 4. Eficiência

Cruza a adoção com indicadores operacionais, quando há fonte disponível (ferramenta de incidentes, histórico de alertas):

| Indicador | Fonte | Leitura |
| --- | --- | --- |
| MTTD e MTTR por subdomínio, antes e depois da adoção | Ferramenta de incidentes | O framework melhora detecção e resposta? |
| Incidentes sem alerta prévio | Incidentes × histórico de alertas | Cobertura real, não só declarada |
| Alertas inválidos (falso positivo) | Histórico de alertas, reconhecimentos | Qualidade dos alertas, fadiga |
| Alertas disparados sem ação | Histórico de alertas | Alertas que deveriam ser painéis |
| Tempo para construir um dashboard | Histórico dos PRs de artefatos | Custo de adoção cai com templates e agente? |
| Uso dos dashboards | Métricas de acesso do backend, quando existem | O dashboard é usado ou é decoração? |

> Correlação não é causalidade. O Scorecard mostra tendências por subdomínio; a interpretação continua humana.

## Indicadores

Resumo para a liderança, por organização, BU e domínio:

- **Cobertura:** % de subdomínios core com pelo menos Bronze.
- **Conformidade:** % de artefatos `[Do11y]` sem violações.
- **Maturidade:** distribuição de medalhas e evolução por trimestre.
- **Eficiência:** MTTD, MTTR e incidentes sem alerta nos subdomínios Ouro versus os demais.

## Arquitetura proposta

```mermaid
flowchart LR
    subgraph Fontes
        G[Backends de observabilidade<br/>Grafana, Prometheus/Alertmanager, outros]
        R[Repositórios<br/>runbooks, design docs, artefatos como código]
        I[Ferramenta de incidentes]
    end
    subgraph Scorecard
        C[Conectores] --> N[Modelo normalizado<br/>de artefatos]
        N --> V[Regras de conformidade]
        N --> M[Cálculo de medalhas]
        N --> E[Indicadores de eficiência]
    end
    G --> C
    R --> C
    I --> C
    V & M & E --> O[Saídas]
    O --> J[Relatório JSON / Markdown]
    O --> D[Dashboard Do11y<br/>do próprio Scorecard]
    O --> P[Comentário em PR / CI]
```

Decisões de desenho propostas:

- **Conectores plugáveis** por backend. O primeiro é Grafana (dashboards e alertas) e o repositório Git; outros backends entram por contribuição.
- **Modelo normalizado** (artefato, tipo, nome, segmentos da taxonomia, consulta, links, dono) para que as regras não dependam do fornecedor.
- **Regras como código**, versionadas e testáveis, com o mesmo validador de taxonomia usado no CI.
- **Dois modos:** `check` (no CI, falha o PR) e `report` (agendado, gera o retrato da organização).
- **O próprio Scorecard é observado com o Do11y** (dogfooding): emite métricas e tem dashboard no padrão.
- **Privacidade:** mede times e artefatos, nunca pessoas.

## Interface imaginada

```bash
# no CI do time: valida os artefatos do PR
do11y-scorecard check ./observability

# agendado: retrato da organização
do11y-scorecard report --config scorecard.yaml --output report.md
```

```yaml
# scorecard.yaml
taxonomy:
  prefix: Do11y
  attribute_prefix: do11y
sources:
  - type: grafana
    url: https://grafana.example.com
    token_env: GRAFANA_TOKEN
  - type: git
    path: ./
    runbooks: docs/runbooks
    design_docs: docs/observability
  - type: alertmanager
    url: https://alertmanager.example.com
rules:
  require_runbook: true
  require_panel_for_alert: true
```

## Roadmap do Scorecard

| Etapa | Escopo |
| --- | --- |
| S0 | Este documento |
| S1 | Validador de taxonomia em CLI, usado no CI da implementação de referência |
| S2 | Conector Grafana + Git; regras de conformidade; relatório Markdown |
| S3 | Cálculo de medalhas a partir do design doc e das regras |
| S4 | Indicadores de eficiência com histórico de alertas e uma fonte de incidentes |
| S5 | Dashboard do próprio Scorecard e modo comentário em PR |

## Em aberto

- Nome definitivo da ferramenta.
- Linguagem de implementação (a implementação de referência do framework usa TypeScript; manter a mesma facilita a contribuição).
- Fonte de incidentes de referência (não há padrão aberto dominante).
- Como tratar artefatos que não estão como código (criados à mão no backend).
