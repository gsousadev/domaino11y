# Introdução

O **Do11y** (*domainO11y*) é um framework de observabilidade orientada a domínio. Ele organiza dashboards, alertas e runbooks pelo domínio de negócio, na linguagem do domínio, e define convenções simples o bastante para serem validadas no CI e medidas por ferramenta.

## Por que existe

A maior parte das configurações de observabilidade espelha a topologia de deploy: um dashboard por serviço, um alerta por pod. Os times de produto, porém, pensam em domínios (pedidos, checkout, cadastro). Quando um fluxo do cliente quebra, ninguém enxerga qual parte do domínio está falhando nem o que fazer a respeito.

O Do11y propõe um conjunto pequeno de convenções que fazem a observabilidade falar a [linguagem ubíqua](https://martinfowler.com/bliki/UbiquitousLanguage.html) do domínio (DDD), e ferramentas que mantêm essas convenções honestas no CI e medem se a adoção está funcionando.

## O ecossistema

| Peça | O que é | Status |
| --- | --- | --- |
| [**Do11y Framework**](./framework.md) | A metodologia: princípios, conceitos estratégicos (domínios, níveis, maturidade, adoção) e táticos (taxonomia, pilares, alertas, runbooks, telemetria). | Documentado |
| [**Do11y Scorecard**](../scorecard/index.md) | O ferramental que mede o uso e a eficiência da adoção do framework nos times e na organização. | Conceito |

Outras peças previstas (implementação de referência, catálogo de métricas, agente de IA) estão no [roadmap](../comunidade/roadmap.md).

## Como esta documentação está organizada

| Seção | Para quê | Comece por |
| --- | --- | --- |
| **Começando** | Entender a proposta e ver o framework aplicado de ponta a ponta | [Início rápido](./inicio-rapido.md) |
| **Conceitos** | O plano estratégico: por que e o quê. Conversa com liderança, produto e arquitetura | [Domínios e subdomínios](../conceitos/dominios.md) |
| **Guias** | O plano tático: como construir cada artefato | [Dashboards](../guias/dashboards.md) |
| **Referência** | Regras exatas para consultar durante o trabalho | [Taxonomia de nomes](../referencia/taxonomia.md) |
| **Scorecard** | A ferramenta de medição de adoção | [Visão geral](../scorecard/index.md) |
| **Comunidade** | Roadmap, RFCs e como contribuir | [RFCs](../comunidade/rfcs/index.md) |

## Stack

Neutro de fornecedor por desenho. A implementação de referência usa [OpenTelemetry](https://opentelemetry.io/), [Prometheus](https://prometheus.io/), [Grafana](https://grafana.com/oss/grafana/) e [Tempo](https://grafana.com/oss/tempo/), mas as convenções valem para qualquer backend.

## Sobre o nome

*domainO11y* junta *domain* (DDD) e *o11y* (observabilidade). A abreviação **Do11y** é um easter egg para quem cresceu tomando Dolly. 🥤
