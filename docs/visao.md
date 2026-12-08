# Visão e princípios

## Visão

O Do11y é um guarda-chuva modular de observabilidade e monitoramento. Ele organiza capacidades, padrões e mecanismos de evolução contínua em módulos independentes, para que cada time adote o que precisa, de forma incremental.

O objetivo é tornar a observabilidade **compreensível, acionável e alinhada ao valor de negócio**.

## Razão de existir

1. **Organização e linguagem comum.** Padronizar a observabilidade. Em escala pequena, organiza um time; em escala grande, a empresa inteira fala a mesma língua nos elementos comuns: alertas, dashboards, runbooks e níveis.
2. **Aprendizagem prática e autonomia.** Os times aprendem observabilidade e monitoramento aplicando os conceitos do framework. Não "porque mandaram", mas porque entendem o valor, sabem explicar o porquê de cada artefato e sabem construí-lo direito, sem *cargo cult* de métricas e alertas.
3. **Melhores indicadores de incidentes.** Reduzir o MTTD (tempo para detectar) e o MTTR (tempo para resolver) com sinais claros, runbooks acionáveis e visões agregadas coerentes.
4. **Visão democrática, centrada no domínio.** Estruturar métricas, alertas e dashboards por domínio e subdomínio, na linguagem ubíqua, para que a observabilidade seja compreensível por áreas técnicas e não técnicas. Isso reduz a dependência de especialistas e aproxima a conversa do problema que o sistema resolve ("Checkout" em vez de `orders-api-v2`).

## O problema que ataca

| Dimensão | Sintomas |
| --- | --- |
| Técnica | Observabilidade fragmentada; dashboards inconsistentes; alertas não acionáveis; métricas sem correlação entre si |
| Organizacional | Ausência de padrão; dependência forte de especialistas; silos de conhecimento |
| Negócio | Pouca visibilidade para stakeholders; monitoramento desconectado do impacto real |
| Consequência | MTTD e MTTR altos; incidentes que ninguém monitorava; onboarding difícil em times novos |

## Princípios de design

1. **Orientado a domínio.** O domínio de negócio é o eixo de organização, não a topologia de deploy.
2. **Democrático.** Quem não conhece a arquitetura deve entender o que está sendo monitorado.
3. **Aprender fazendo (anti *cargo cult*).** Cada artefato tem um porquê explícito; copiar sem entender não conta como adoção.
4. **Adoção incremental.** Nenhum time precisa adotar tudo de uma vez. A [maturidade](framework/maturidade.md) dá o caminho.
5. **Pilares inseparáveis.** Dashboard, alerta e runbook nascem juntos.
6. **Como código.** Artefatos versionados, revisados em PR e validados no CI.
7. **Neutro de fornecedor.** As convenções valem para qualquer backend; a implementação de referência usa ferramentas abertas.
8. **Medível.** A adoção é medida por ferramenta ([Scorecard](scorecard/README.md)), não por opinião.

## Estratégico e tático

O framework separa dois planos:

- **Estratégico:** por que e o quê. Visão, domínios, níveis, maturidade e estratégia de adoção. Conversa com liderança, produto e arquitetura.
- **Tático:** como. Taxonomia, templates de dashboards, alertas e runbooks, padrão de telemetria e design doc. Conversa com quem implementa.

Veja o [índice do framework](framework/README.md).

## Evolução prevista

O conceito começou como um projeto (padrões para um conjunto de times), virou um framework (metodologia reutilizável) e, depois, uma plataforma de módulos independentes. O Do11y parte desse terceiro estágio:

| Módulo | Propósito |
| --- | --- |
| Framework | Padrões e templates: alertas, dashboards, runbooks e níveis |
| Scorecard | Medição de adoção, conformidade e maturidade |
| Metrics (futuro) | Catálogo de métricas técnicas e de negócio por domínio |
