# Início rápido

Este é o caminho mínimo para um time sair do zero e chegar à medalha **Bronze** em um subdomínio. Cada passo aponta para a página que detalha o assunto; o [exemplo completo](./exemplo.md) mostra o mesmo caminho aplicado ao Checkout de um e-commerce fictício.

```mermaid
flowchart LR
    A[Mapear domínios<br/>e subdomínios] --> B[Escrever o<br/>design doc]
    B --> C[N1: saúde técnica<br/>+ alertas + runbooks]
    C --> D[N2: funcionalidades<br/>críticas]
    D --> E[N3: métricas<br/>de negócio]
    E --> F[Medir com o<br/>Scorecard]
    F -->|evoluir medalha| B
```

## 1. Mapeie o domínio

Liste os subdomínios que o time atende, o tipo de cada um (core, suporte, genérico) e os componentes por trás deles. Escolha **um subdomínio core** para começar.

Veja [Domínios e subdomínios](../conceitos/dominios.md).

## 2. Escreva o design doc

Um documento curto, versionado junto com os artefatos, que registra o mapa, as funcionalidades críticas, os indicadores de negócio e o plano de medalhas. Use o template pronto.

Veja [Design doc](../guias/design-doc.md).

## 3. Instrumente com atributos de domínio

Adicione os atributos `do11y.domain` e `do11y.subdomain` aos sinais do serviço, para que métricas, traces e logs possam ser agrupados pela linguagem do domínio.

Veja [Telemetria com OpenTelemetry](../guias/telemetria.md).

## 4. Construa o N1 com os três pilares

- Um dashboard N1 seguindo a [taxonomia](../referencia/taxonomia.md): `[Do11y][Domínio][Subdomínio][N1] Saúde técnica`.
- Ao menos um alerta N1, usando a mesma consulta de um painel do dashboard.
- Um runbook para cada alerta.

Veja [Níveis](../conceitos/niveis.md), [Dashboards](../guias/dashboards.md), [Alertas](../guias/alertas.md) e [Runbooks](../guias/runbooks.md).

## 5. Versione como código

Dashboards, alertas e runbooks vão para o repositório, passam por revisão em PR e são validados no CI. Com isso, o subdomínio cumpre os critérios da medalha Bronze.

Veja [Maturidade](../conceitos/maturidade.md).

## Próximos passos

- **Prata:** identifique as funcionalidades críticas e construa o N2.
- **Ouro:** mapeie as métricas de negócio no [refinamento](../fluxo/refinamento-de-negocio.md), com produto, instrumente a partir de eventos de domínio e construa o N3.
- Leve a observabilidade para o [fluxo de desenvolvimento](../fluxo/index.md) do time, para que cada funcionalidade nova já nasça com suas métricas.
- Leve o framework para outros times com a [estratégia de adoção](../conceitos/adocao.md).
