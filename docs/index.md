---
layout: home
title: Observabilidade orientada a domínio

hero:
  name: Do11y
  text: Observabilidade orientada a domínio, como código.
  tagline: Dashboards, alertas e runbooks organizados por domínio de negócio e escritos na linguagem do domínio, e não por microsserviço.
  image:
    src: /logo.svg
    alt: Do11y
  actions:
    - theme: brand
      text: Começar
      link: /comecando/introducao
    - theme: alt
      text: Início rápido
      link: /comecando/inicio-rapido
    - theme: alt
      text: Ver no GitHub
      link: https://github.com/gsousadev/domaino11y

features:
  - icon: 🧭
    title: Orientado a domínio
    details: O domínio de negócio é o eixo de organização. "Checkout" em vez de orders-api-v2, na linguagem ubíqua do DDD.
    link: /conceitos/dominios
    linkText: Domínios e subdomínios
  - icon: 🧱
    title: Três níveis por subdomínio
    details: N1 técnico, N2 funcionalidade e N3 negócio. Cada nível responde a uma pergunta diferente para um público diferente.
    link: /conceitos/niveis
    linkText: Níveis de observabilidade
  - icon: 🔺
    title: Pilares inseparáveis
    details: Dashboard para ver, alerta para ser acionado, runbook para agir. Um dashboard sem alerta e sem runbook é decoração.
    link: /conceitos/pilares
    linkText: Pilares
  - icon: 🏷️
    title: Taxonomia previsível
    details: "[Do11y][Domínio][Subdomínio][Nível] Nome. Pessoas, ferramentas de CI e agentes de IA acham e validam qualquer artefato."
    link: /referencia/taxonomia
    linkText: Taxonomia de nomes
  - icon: 🥇
    title: Maturidade por medalhas
    details: Bronze, Prata, Ouro e Diamante. Um caminho incremental, sem cargo cult de dashboards copiados.
    link: /conceitos/maturidade
    linkText: Maturidade
  - icon: 📊
    title: Adoção medida, não opinada
    details: O Scorecard lê os artefatos nos backends, valida a taxonomia e calcula a maturidade de cada subdomínio.
    link: /scorecard/
    linkText: Do11y Scorecard
---

## Em uma frase

> Para cada subdomínio que importa ao negócio, existe um conjunto de dashboards em três níveis, cada um com alertas ligados às mesmas consultas e runbooks que dizem o que fazer, todos com nomes previsíveis e versionados como código.

```
[Do11y][Pedidos][Checkout][N2] Taxa de sucesso da autorização de pagamento
```

| Nível | Pergunta | Exemplos |
| --- | --- | --- |
| **N1 · Técnico** | Está de pé e saudável? | Disponibilidade, latência, taxa de erro |
| **N2 · Funcionalidade** | As capacidades funcionam? | Taxa de sucesso por caso de uso ou endpoint |
| **N3 · Negócio** | O domínio está entregando valor? | Conversão, etapas do funil, throughput de negócio |

::: warning Status: conceito (v0)
Nada aqui está pronto para produção. A implementação de referência e o Scorecard estão no [roadmap](/comunidade/roadmap).
:::
