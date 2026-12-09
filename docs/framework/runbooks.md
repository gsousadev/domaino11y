# Runbooks

Um runbook transforma um alerta em ação. Ele é escrito para a pessoa que está de plantão às 3 da manhã e **não** conhece o serviço.

## Regras

1. Um runbook por alerta (ou por família de alertas com o mesmo diagnóstico).
2. Mesmo nome base do alerta, com numeração `R-NN` por subdomínio.
3. Passos verificáveis: cada passo diz onde olhar e o que esperar ver.
4. Links diretos (dashboard, consulta, logs, traces), nada de "procure no sistema".
5. Revisado depois de cada incidente em que foi usado.

## Template

```markdown
# [Do11y][Domínio][Subdomínio] R-NN Nome do alerta

- **Alerta:** link
- **Dashboard:** link (painel exato)
- **Severidade:** P1 | P2 | P3
- **Dono:** time
- **Última revisão:** AAAA-MM-DD

## Contexto
O que este alerta significa em linguagem de negócio. Qual o impacto para o cliente.
Por que o limiar ou o baseline é o que é.

## Diagnóstico
1. Abrir o painel X. Esperado: ...
2. Conferir deploys e mudanças de feature flag nas últimas 2 h.
3. Conferir as dependências Y e Z (painel ...).
4. Consultar logs/traces com o filtro ...

## Causas conhecidas
| Sintoma | Causa provável | Ação |
| --- | --- | --- |

## Ações de correção
- Mitigação imediata (rollback, desligar flag, escalar réplicas...).
- Correção definitiva (abrir tarefa, link do template).

## Escalonamento
- Quando escalar, para quem, por qual canal.
- Dependências externas: contato e SLA.

## Histórico
- AAAA-MM-DD: incidente, o que funcionou, o que mudou neste runbook.
```
