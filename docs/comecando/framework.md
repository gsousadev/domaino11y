# Do11y Framework

A metodologia do ecossistema. Define **o que** observar, **como organizar** e **como evoluir**, sem amarrar a um fornecedor.

## Como ler

Comece pela [visão e princípios](./visao.md). Depois, siga o plano que interessa:

### Estratégico (por que e o quê)

| Documento | Conteúdo |
| --- | --- |
| [Domínios e subdomínios](../conceitos/dominios.md) | Como usar DDD para descobrir o que observar e mapear serviços para domínios |
| [Níveis de observabilidade](../conceitos/niveis.md) | N1 técnico, N2 funcionalidade, N3 negócio e o dashboard de negócio |
| [Pilares](../conceitos/pilares.md) | Dashboard, alerta e runbook, e por que nascem juntos |
| [Maturidade](../conceitos/maturidade.md) | Medalhas Bronze, Prata, Ouro e Diamante |
| [Estratégia de adoção](../conceitos/adocao.md) | Como levar o framework a muitos times sem *cargo cult* |

### Tático (como)

| Documento | Conteúdo |
| --- | --- |
| [Taxonomia de nomes](../referencia/taxonomia.md) | O padrão `[Do11y][Domínio][Subdomínio][Nível]` e suas regras |
| [Dashboards](../guias/dashboards.md) | Tipos de dashboard, conteúdo mínimo por nível e navegação |
| [Alertas](../guias/alertas.md) | Alertas ligados a dashboards, severidade, árvore de decisão e anti-padrões |
| [Runbooks](../guias/runbooks.md) | Template e regras de um runbook acionável |
| [Telemetria com OpenTelemetry](../guias/telemetria.md) | Convenções de métricas, atributos de domínio e batch jobs |
| [Design doc simplificado](../guias/design-doc.md) | Template para planejar a observabilidade de um domínio |
| [Fluxo de desenvolvimento](../fluxo/index.md) | Onde a observabilidade entra no refinamento, na implementação e na revisão; mapa de métricas N3 |
| [Exemplo completo](./exemplo.md) | Um domínio fictício do zero até a medalha Ouro |

## O framework em uma frase

> Para cada subdomínio que importa ao negócio, existe um conjunto de dashboards em três níveis, cada um com alertas ligados às mesmas consultas e runbooks que dizem o que fazer, todos com nomes previsíveis e versionados como código.

## Fluxo de adoção em um time

```mermaid
flowchart LR
    A[Mapear domínios<br/>e subdomínios] --> B[Escrever o<br/>design doc]
    B --> C[N1: saúde técnica<br/>+ alertas + runbooks]
    C --> D[N2: funcionalidades<br/>críticas]
    D --> E[N3: métricas<br/>de negócio]
    E --> F[Medir com o<br/>Scorecard]
    F -->|evoluir medalha| B
```
