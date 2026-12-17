# domainO11y (Do11y)

**Observabilidade orientada a domínio, como código.** Dashboards, alertas e runbooks organizados por domínio de negócio e escritos na linguagem do domínio, e não por microsserviço.

> *Domain-oriented observability as code. Dashboards, alerts and runbooks organized by business domain and written in the domain's own language. Documentation is in Brazilian Portuguese for now.*

> Status: conceito. Nada aqui está pronto para produção. Veja o [roadmap](docs/comunidade/roadmap.md).

📖 **Documentação:** https://gsousadev.github.io/domaino11y/

## Por que existe

A maior parte das configurações de observabilidade espelha a topologia de deploy: um dashboard por serviço, um alerta por pod. Os times de produto, porém, pensam em domínios (pedidos, checkout, cadastro). Quando um fluxo do cliente quebra, ninguém enxerga qual parte do domínio está falhando nem o que fazer a respeito.

O Do11y propõe um conjunto pequeno de convenções que fazem a observabilidade falar a [linguagem ubíqua](https://martinfowler.com/bliki/UbiquitousLanguage.html) do domínio (DDD), e ferramentas que mantêm essas convenções honestas no CI e medem se a adoção está funcionando.

## O ecossistema

| Peça | O que é | Status |
| --- | --- | --- |
| [**Do11y Framework**](docs/comecando/framework.md) | A metodologia: princípios, conceitos estratégicos (domínios, níveis, maturidade, adoção) e táticos (taxonomia, pilares, alertas, runbooks, telemetria). | Documentado |
| [**Do11y Scorecard**](docs/scorecard/index.md) | O ferramental que mede o uso e a eficiência da adoção do framework nos times e na organização: lê os artefatos nos backends de observabilidade, valida taxonomia e conteúdo e calcula a maturidade. | Conceito |

Outras peças previstas (implementação de referência, catálogo de métricas, agente de IA) estão no [roadmap](docs/comunidade/roadmap.md).

## Ideias centrais, em uma página

**Três pilares, sempre juntos.** Dashboard (ver o problema), alerta (ser acionado quando importa) e runbook (saber agir). Um dashboard sem alerta e sem runbook é decoração.

**Três níveis por domínio.**

| Nível | Pergunta | Exemplos |
| --- | --- | --- |
| N1 · Técnico | Está de pé e saudável? | Disponibilidade, latência, taxa de erro |
| N2 · Funcionalidade | As capacidades funcionam? | Taxa de sucesso por caso de uso ou endpoint |
| N3 · Negócio | O domínio está entregando valor? | Conversão, etapas do funil, throughput de negócio |

**Taxonomia de nomes.** Todo artefato tem um nome previsível, para que pessoas, ferramentas e agentes de IA consigam encontrá-lo e validá-lo:

```
[Do11y][Domínio][Subdomínio][Nível] Nome
```

Por exemplo: `[Do11y][Pedidos][Checkout][N2] Taxa de sucesso da autorização de pagamento`.

**Maturidade por medalhas.** Os times evoluem por níveis (Bronze → Prata → Ouro → Diamante), em vez de copiar dashboards que não entendem.

## Mapa da documentação

A documentação é publicada como site em https://gsousadev.github.io/domaino11y/ (fonte em [`docs/`](docs/)). Para rodar localmente: `npm ci && npm run docs:dev`.


- [Visão e princípios](docs/comecando/visao.md)
- [Do11y Framework](docs/comecando/framework.md)
- [Do11y Scorecard](docs/scorecard/index.md)
- [RFCs](docs/comunidade/rfcs/index.md)
- [Roadmap](docs/comunidade/roadmap.md)
- [Glossário](docs/referencia/glossario.md)

## Stack

Neutro de fornecedor por desenho. A implementação de referência usa [OpenTelemetry](https://opentelemetry.io/), [Prometheus](https://prometheus.io/), [Grafana](https://grafana.com/oss/grafana/) e [Tempo](https://grafana.com/oss/tempo/), mas as convenções valem para qualquer backend.

## Sobre o nome

*domainO11y* junta *domain* (DDD) e *o11y* (observabilidade). A abreviação **Do11y** é um easter egg para quem cresceu tomando Dolly. 🥤

## Licença

[Apache License 2.0](LICENSE). Código e documentação podem ser usados, modificados e redistribuídos, inclusive em uso comercial, mantendo o aviso de licença.
