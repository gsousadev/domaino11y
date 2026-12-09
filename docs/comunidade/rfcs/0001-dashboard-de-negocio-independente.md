# RFC 0001: Dashboard de negócio como artefato independente do N3

- **Status:** aceita
- **Data:** 2026-12-08 (migrada para o Do11y; a decisão é anterior ao projeto aberto)

## Contexto

O N3 nasceu como o terceiro nível do dashboard de um subdomínio: métricas de negócio ao lado das técnicas, para o time dono. Na prática, apareceu outro público, produto e liderança, que quer:

- Ver vários subdomínios juntos numa leitura de negócio (por exemplo, o funil inteiro de Pedidos).
- Não navegar por painéis técnicos para chegar ao que interessa.
- Ritmo de leitura diferente (diário ou semanal, e não durante um incidente).

Misturar as duas coisas no mesmo artefato deixa o dashboard do time poluído e o de negócio incompleto.

## Proposta

1. Criar o nível `BIZ` na [taxonomia](../../referencia/taxonomia.md): `[Do11y][Domínio][Subdomínio ou Geral][BIZ] Nome`.
2. O dashboard `BIZ` **consome** métricas de N3 já instrumentadas; ele não define métricas próprias.
3. O N3 continua existindo no dashboard do subdomínio, com foco em detecção (o que alerta).
4. O dashboard `BIZ` pode agregar vários subdomínios e usa navegação *hub and spoke* para os dashboards dos times.
5. O `BIZ` não é exigido para nenhuma medalha; é recomendado a partir de Ouro.

## Alternativas consideradas

- **Só N3 no dashboard do time.** Não atende o público de negócio, que precisa de visão entre subdomínios.
- **Substituir o N3 pelo BIZ.** Tira do time a visão de negócio no momento do incidente, que é quando ela pega falhas silenciosas.

## Impacto

- Taxonomia ganha o valor `BIZ` no segmento de nível.
- Scorecard passa a reconhecer `BIZ` como nível válido e a verificar que suas consultas usam métricas de N3 existentes.
