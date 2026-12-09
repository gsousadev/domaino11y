# Alertas

## Princípios

1. **Acionável ou não existe.** Se quem recebe o alerta não tem o que fazer, ele é ruído. Vira painel, não alerta.
2. **Mesma consulta do dashboard.** O alerta é derivado de um painel. Quem recebe abre o dashboard e vê o que disparou.
3. **Anomalia persistente, não pico.** Use janelas e confirmações (por exemplo, 3 de 5 minutos) para não alertar ruído.
4. **Sempre com runbook.** Todo alerta linka um runbook. Sem runbook, não sobe para produção.
5. **Sintoma antes de causa.** Prefira alertar o que o cliente sente (sucesso, latência, conversão) a alertar CPU e memória.

## Severidade

| Severidade | Quando | Resposta esperada |
| --- | --- | --- |
| **P1** | Impacto amplo para clientes ou negócio agora | Acionar o plantão imediatamente, a qualquer hora |
| **P2** | Impacto parcial ou degradação relevante | Tratar no horário comercial do mesmo dia, ou acionar plantão se piorar |
| **P3** | Tendência ou risco, sem impacto ao cliente ainda | Criar tarefa, revisar na rotina do time |

A severidade faz parte do nome do alerta (ver [taxonomia](../referencia/taxonomia.md)) e define o canal (pager, canal do time, fila de tarefas). Organizações sem operação 24/7 podem não ter P1 fora do horário; o importante é que a regra seja explícita.

## Tipos de detecção

| Tipo | Quando usar | Exemplo |
| --- | --- | --- |
| **Limiar estático** | Limites conhecidos e estáveis; SLOs; *safety nets* | Latência p90 > 5 s; taxa de erro 5xx > 2% |
| **Baseline sazonal** | Métricas com padrão por hora ou dia, típicas do N3 | Taxa de rejeição acima do esperado para este horário |
| **Burn rate de SLO** | Funcionalidades com SLO definido | Consumo do error budget 14x acima do normal em 1 h |
| **Ausência de dados** | Fluxos que não podem parar | Nenhum pedido concluído em 10 min no horário comercial |
| **Detecção automática do fornecedor** | Problemas genéricos de infraestrutura, quando o backend oferece | Anomalias de serviço detectadas pela ferramenta |

### Safety net

Alertas de baseline aprendem com o passado e podem "normalizar" um problema que dura dias. Para métricas críticas, combine o baseline com um **limiar estático de segurança**. Exemplo: baseline sazonal para a taxa de aprovação e, em paralelo, um alerta estático se a aprovação passar de 90% (indício de que uma validação parou de rejeitar).

## Árvore de decisão

```mermaid
flowchart TD
    A[Quero ser avisado sobre X] --> B{Alguém precisa agir<br/>quando X acontece?}
    B -- não --> P[Painel no dashboard,<br/>sem alerta]
    B -- sim --> C{A detecção automática do<br/>backend cobre X bem?}
    C -- sim --> D[Usar a detecção automática,<br/>com nome e runbook do Do11y]
    C -- não --> E{X tem padrão sazonal?}
    E -- sim --> F[Baseline sazonal<br/>+ safety net estático]
    E -- não --> G{Existe SLO?}
    G -- sim --> H[Burn rate]
    G -- não --> I[Limiar estático]
    D & F & H & I --> J[Definir severidade,<br/>escrever runbook, ligar ao painel]
```

## Anti-padrões

- Alerta de CPU ou memória sem relação com sintoma de cliente.
- Alerta sem runbook, ou com runbook "verificar logs".
- Alerta que dispara toda semana e é ignorado (fadiga). Ajustar ou remover.
- Consulta do alerta diferente da consulta do painel.
- Severidade P1 para tudo.
- Alerta duplicado em níveis diferentes para o mesmo sintoma sem hierarquia clara.

## Qualidade dos alertas (medida pelo Scorecard)

- Percentual de alertas com runbook e dashboard ligados.
- Alertas que dispararam e foram reconhecidos versus ignorados.
- Alertas inválidos (falsos positivos) por período.
- Incidentes sem alerta prévio (o sistema quebrou e ninguém foi avisado).
