# Domínios e subdomínios

## Por que domínio, e não serviço

A organização técnica dos dados de monitoramento (por serviço, cluster, pod) faz sentido para quem escreveu o código, mas dificulta a vida de quem está fora dele: produto, central de operações (*command center*), suporte, outros squads, liderança.

O Do11y estrutura a observabilidade por **domínio** e **subdomínio**, inspirado no Domain-Driven Design. O negócio fica no centro, e o monitoramento passa a responder perguntas como "o checkout está funcionando?" em vez de "o `orders-api` está com p99 alto?".

### Vantagens

- **Visão intuitiva.** Quem não conhece os microsserviços entende o que está sendo monitorado.
- **Comunicação entre áreas.** Técnicos e não técnicos usam as mesmas palavras.
- **Democratização.** Central de operações e times de produto navegam sem conhecer a arquitetura a fundo; cai a dependência de especialistas.
- **Foco em valor.** Fica clara a ligação entre o monitoramento e o impacto no negócio, o que ajuda a priorizar investimento nos domínios mais críticos.

## Conceitos de DDD usados

| Conceito DDD | Uso no Do11y |
| --- | --- |
| **Domínio** | A área de negócio principal atendida pelo sistema. É o primeiro nível de organização dos artefatos. Ex.: Pedidos. |
| **Subdomínio** | Uma subdivisão funcional dentro do domínio, com escopo restrito. Cada subdomínio relevante tem seus próprios dashboards. Ex.: Checkout, Devolução. |
| **Tipo de subdomínio** (core, suporte, genérico) | Define a prioridade e a profundidade da observabilidade. Subdomínios *core* chegam a N3 primeiro. |
| **Linguagem ubíqua** | Os nomes de dashboards, alertas, métricas e runbooks usam os termos do negócio. |
| **Bounded context** | Fronteira útil para decidir onde termina um subdomínio observado e quais serviços o compõem. |
| **Eventos de domínio** | Boas fontes de métricas de N3 (pedido criado, pagamento autorizado, devolução solicitada). |

> Domínio e subdomínio às vezes são chamados de **produto** e **subproduto** em organizações orientadas a produto. Os termos são equivalentes no framework.

## Guia de identificação

1. **Liste as capacidades de negócio** que o time entrega, com as palavras que produto e clientes usam.
2. **Agrupe em domínios.** Um domínio responde a uma pergunta de negócio ampla ("o cliente consegue comprar?").
3. **Quebre em subdomínios** quando partes do domínio têm ciclos, usuários ou riscos diferentes. Regra prática: se a falha de uma parte exige um runbook diferente, ela merece ser um subdomínio.
4. **Classifique** cada subdomínio em core, suporte ou genérico.
5. **Mapeie os componentes técnicos** (APIs, workers, consumidores, jobs, dependências externas) para cada subdomínio. Um componente pode servir a mais de um subdomínio; registre isso.
6. **Valide com produto.** Se a pessoa de produto não reconhece o nome, ele não é linguagem ubíqua.
7. **Registre o mapa** no [design doc](../guias/design-doc.md) e, quando possível, em código (ver [telemetria](../guias/telemetria.md), atributos `do11y.domain` e `do11y.subdomain`).

### Exemplo de mapa

| Domínio | Subdomínio | Tipo | Componentes |
| --- | --- | --- | --- |
| Pedidos | Checkout | core | `checkout-api`, `pricing-worker`, gateway de pagamento (externo) |
| Pedidos | Devolução | suporte | `returns-api`, `refund-consumer` |
| Pedidos | Notificações | genérico | `notification-worker`, provedor de e-mail (externo) |

## Desafios comuns

| Desafio | Abordagem |
| --- | --- |
| Mapear microsserviços para domínios é difícil (serviços que fazem de tudo, nomes técnicos) | Começar com uma documentação simples associando cada componente ao subdomínio que suporta. O mapa imperfeito já melhora a conversa. |
| Manter a estrutura em ambientes dinâmicos | Definir um fluxo de atualização: novo serviço ou funcionalidade exige atualizar o mapa, os dashboards e os runbooks. O [Scorecard](../scorecard/index.md) detecta artefatos órfãos. |
| Domínios que atravessam vários times | Cada time é dono dos subdomínios que entrega; o dashboard de domínio agrega os subdomínios (navegação *hub and spoke*, ver [dashboards](../guias/dashboards.md)). |
| Discussão infinita sobre fronteiras | O objetivo é observabilidade útil, não um modelo de domínio perfeito. Registrar a decisão e seguir; revisar por RFC se doer. |
