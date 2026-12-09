# Refinamento técnico: do mapa à instrumentação

O [refinamento de negócio](./refinamento-de-negocio.md) diz **o que** medir. O refinamento técnico decide **onde e como**: em qual ponto do código o fato acontece, com que nome e atributos o sinal sai, e quais painéis, alertas e runbooks nascem junto.

## Entradas e saídas

| Entra | Sai |
| --- | --- |
| Mapa de métricas N3 da funcionalidade | Tarefas de instrumentação na própria história |
| [Design doc](../guias/design-doc.md) do subdomínio | Design doc atualizado (seções 3 a 5) |
| Funcionalidades críticas (N2) já mapeadas | Painéis, alertas e runbooks planejados, com nomes da [taxonomia](../referencia/taxonomia.md) |

## Passo a passo

### 1. Ancorar cada indicador num evento de domínio

Para cada linha do mapa, encontre o ponto do código onde o fato **de negócio** acontece, de preferência o evento de domínio (`PedidoCriado`), e não o handler HTTP. Emitir a métrica a partir do evento mantém o N3 alinhado ao modelo e o protege de refatorações de rota ([telemetria](../guias/telemetria.md)).

Se o fato não existe como evento, isso é um achado de modelagem, não só de observabilidade: registre e discuta com quem cuida do modelo.

### 2. Nomear e escolher o tipo

- Nome: `<domínio>.<subdomínio>.<evento_ou_indicador>`, na linguagem do mapa.
- Contadores para eventos (`iniciados`, `concluidos`, `recusados`); histogramas para valores (`valor`, `duracao`).
- Taxas e conversões são calculadas no backend a partir dos contadores, não emitidas prontas.

### 3. Conferir dimensões e cardinalidade

Cada dimensão do mapa vira atributo. Antes de aceitar, confira:

- Tem poucos valores possíveis? `faixa_valor` com 4 faixas sim; `valor` exato não.
- Nenhum identificador (cliente, pedido, sessão). Para investigar casos individuais, use traces e logs.
- Faixas são definidas no código, uma vez, com nomes do domínio.

### 4. Ligar o N3 ao N2

Toda métrica N3 tem por trás uma ou mais funcionalidades críticas. Se o indicador "conversão por faixa de valor" cair, qual funcionalidade o time olha primeiro? Registre essa ligação: ela vira o primeiro passo do runbook.

### 5. Planejar painéis, alertas e runbooks

| Do mapa | Vira |
| --- | --- |
| Indicador | Painel no dashboard `[N3]` do subdomínio |
| Comportamento normal | Comparação com o período anterior no painel; baseline do alerta |
| Alerta? = P1/P2/P3 | Alerta com a mesma consulta do painel, mais um runbook |
| Decisão que habilita | Seção "O que fazer" do runbook |
| Indicador de leitura executiva | Candidato ao dashboard `[BIZ]` ([RFC 0001](../comunidade/rfcs/0001-dashboard-de-negocio-independente.md)) |

### 6. Escrever as tarefas e os critérios de aceite

As tarefas de observabilidade entram **na mesma história** da funcionalidade, e não num card separado para depois. Exemplos de critério de aceite:

```gherkin
Dado que um pedido parcelado é criado
Quando o evento PedidoCriado é publicado
Então o contador pedidos.checkout.concluidos é incrementado
  E o atributo parcelas indica a faixa de parcelas
  E o atributo faixa_valor está preenchido
```

- O painel "Conversão por faixa de valor" existe no dashboard `[Do11y][Pedidos][Checkout][N3]` e usa a consulta revisada.
- O alerta `[Do11y][Pedidos][Checkout][N3][P2] Recusa de pagamento parcelado acima do esperado` linka o runbook.

## Testando a instrumentação

Métrica de negócio errada é pior que métrica ausente, porque gera decisão errada. Trate a instrumentação como código:

- **Teste unitário ou de integração** que verifica a emissão do sinal com o nome e os atributos esperados (os SDKs do OpenTelemetry têm *exporters* em memória para isso).
- **Validação no CI** de nomes de dashboards e alertas pela taxonomia ([Scorecard](../scorecard/index.md)).
- **Primeira leitura com produto** depois do deploy: o número tem a ordem de grandeza esperada?

## Checklist do refinamento técnico

- [ ] Cada indicador do mapa tem um evento de domínio de origem.
- [ ] Nomes e tipos de métrica definidos; taxas calculadas no backend.
- [ ] Dimensões com cardinalidade controlada.
- [ ] Ligação N3 → N2 registrada.
- [ ] Painéis, alertas e runbooks planejados com nomes da taxonomia.
- [ ] Tarefas e critérios de aceite de observabilidade na própria história.
- [ ] Design doc atualizado.
