# Observabilidade no fluxo de desenvolvimento

Observabilidade feita depois do deploy é observabilidade de quem sobrou para fazer. Quase sempre é o time técnico, com o que está à mão: contagem de requests, taxa de erro, latência. Isso cobre bem o [N1 e o N2](../conceitos/niveis.md), mas deixa o **N3** pobre, porque métrica de negócio depende de quem conhece o negócio.

O Do11y trata a observabilidade como parte do fluxo de entrega, com um momento e um dono em cada etapa. A ideia central desta seção:

> Uma funcionalidade só está refinada quando o time sabe **como vai saber se ela funcionou**. As métricas de N3 são definidas no refinamento, por produto e engenharia juntos, e não descobertas depois do deploy.

## As etapas

```mermaid
flowchart LR
    A[Refinamento<br/>de negócio] --> B[Refinamento<br/>técnico]
    B --> C[Implementação]
    C --> D[Revisão e CI]
    D --> E[Deploy e<br/>validação]
    E --> F[Revisão da<br/>métrica]
    F -->|ajusta o mapa| A
```

| Etapa | Pergunta de observabilidade | Quem participa | Artefato |
| --- | --- | --- | --- |
| [Refinamento de negócio](./refinamento-de-negocio.md) | Como vamos saber se isto entregou valor? | Produto, engenharia, e quem decide com o dado (operações, dados, negócio) | Mapa de métricas N3 |
| [Refinamento técnico](./refinamento-tecnico.md) | Onde no código o fato acontece e como vira sinal? | Engenharia (com produto disponível para dúvidas) | Tarefas de instrumentação, painéis e alertas; [design doc](../guias/design-doc.md) atualizado |
| Implementação | O sinal está sendo emitido com o nome e os atributos certos? | Engenharia | Código instrumentado, dashboards e alertas como código |
| Revisão e CI | Os artefatos seguem a [taxonomia](../referencia/taxonomia.md)? Todo alerta tem runbook? | Engenharia, validador do [Scorecard](../scorecard/index.md) | PR aprovado |
| Deploy e validação | A métrica aparece em produção com valores plausíveis? | Engenharia e produto | Primeira leitura registrada |
| Revisão da métrica | A métrica ajudou alguém a decidir alguma coisa? | Produto e engenharia | Mapa ajustado: métrica mantida, mudada ou removida |

## Critérios de pronto

Os critérios abaixo entram na definição de pronto do time. Eles são o jeito mais barato de garantir que o N3 não fique para depois.

**Definition of Ready** (a história pode entrar na sprint):

- [ ] Há pelo menos uma pergunta de negócio que a funcionalidade deve responder, ou está registrado que ela não muda nenhum indicador.
- [ ] Cada métrica N3 nova tem definição, fonte (evento de domínio) e a decisão que ela habilita ([mapa de métricas](./refinamento-de-negocio.md#o-mapa-de-metricas-n3)).
- [ ] Produto validou os nomes na linguagem ubíqua.

**Definition of Done** (a história pode ser fechada):

- [ ] Métricas instrumentadas com os nomes do mapa e visíveis em produção.
- [ ] Painéis no dashboard N3 do subdomínio; alertas com runbook, quando o mapa pedir alerta.
- [ ] Primeira leitura feita com produto (o número faz sentido?).
- [ ] Data da revisão da métrica marcada.

## Por que isso importa para a maturidade

A medalha **Ouro** exige métricas N3 instrumentadas a partir de eventos de domínio e um dashboard que produto reconhece e usa ([maturidade](../conceitos/maturidade.md)). Sem o refinamento conjunto, o time até chega aos artefatos, mas o critério "produto usa" não se sustenta: ninguém usa um dashboard que não respondeu a uma pergunta que fez.

## Anti-padrões

| Anti-padrão | Sintoma | Correção |
| --- | --- | --- |
| **N3 pensado só pelo tech** | "Negócio" no dashboard é volume de requests ou de mensagens na fila | Mapear no refinamento de negócio, com produto na sala |
| **Métrica sem decisão** | Ninguém sabe dizer o que faria se o número subisse ou caísse | Toda métrica do mapa tem a coluna "decisão que habilita"; sem decisão, ela não entra |
| **Métrica de vaidade** | Só cresce (total acumulado de cadastros), nunca alerta | Prefira taxas e proporções com período comparável |
| **Definição implícita** | Dois dashboards mostram "conversão" com valores diferentes | Definição escrita no mapa, com numerador, denominador e janela |
| **Instrumentar depois** | "Coloca a métrica no próximo sprint" | Instrumentação é tarefa da própria história (Definition of Done) |
| **Mapa congelado** | Métricas que ninguém olha há meses continuam no dashboard | Revisão da métrica após o deploy; remover também é resultado |
