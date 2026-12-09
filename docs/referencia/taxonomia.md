# Taxonomia de nomes

Todo artefato do Do11y tem um nome previsível. O padrão serve a três leitores:

- **Pessoas:** acham o dashboard certo pela busca, sem conhecer a arquitetura.
- **Ferramentas:** o [Scorecard](../scorecard/index.md) e os validadores de CI descobrem e auditam os artefatos pelo nome.
- **Agentes de IA:** geram e validam artefatos com uma regra explícita.

## Padrão

```
[Do11y][BU][Domínio][Subdomínio][Nível] Nome descritivo
```

| Segmento | Obrigatório | Regra | Exemplo |
| --- | --- | --- | --- |
| `[Do11y]` | sim | Marca o artefato como parte do framework. É o que permite a descoberta automática; artefatos sem o prefixo ficam fora da medição. | `[Do11y]` |
| `[BU]` | não | Unidade de negócio, em organizações com várias. Omitir em organizações com uma só. | `[Varejo]` |
| `[Domínio]` | sim | Nome do domínio na linguagem ubíqua. | `[Pedidos]` |
| `[Subdomínio]` | sim, exceto em artefatos de domínio | Nome do subdomínio. Use `[Geral]` para artefatos que agregam o domínio inteiro. | `[Checkout]` |
| `[Nível]` | sim | `N1`, `N2`, `N3` ou `BIZ` (dashboard de negócio). | `[N2]` |
| Nome descritivo | sim | Frase curta na linguagem do domínio, dizendo o que se mede. | `Taxa de sucesso da autorização de pagamento` |

### Por tipo de artefato

| Artefato | Formato | Exemplo |
| --- | --- | --- |
| Dashboard | `[Do11y][Domínio][Subdomínio][Nível] Nome` | `[Do11y][Pedidos][Checkout][N1] Saúde técnica` |
| Alerta | `[Do11y][Domínio][Subdomínio][Nível][Severidade] Nome` | `[Do11y][Pedidos][Checkout][N3][P2] Conversão abaixo do esperado` |
| Runbook | `[Do11y][Domínio][Subdomínio] R-NN Nome` (mesmo nome do alerta que atende) | `[Do11y][Pedidos][Checkout] R-01 Conversão abaixo do esperado` |
| SLO | `[Do11y][Domínio][Subdomínio][Nível] SLO Nome` | `[Do11y][Pedidos][Checkout][N2] SLO Autorização de pagamento` |

Severidades: `P1`, `P2`, `P3`, ver [alertas](../guias/alertas.md#severidade).

## Regras

1. **Linguagem ubíqua, não técnica.** `[Checkout]`, e não `[checkout-api]`.
2. **Grafia estável.** Mesmo domínio, mesma grafia, em todos os artefatos. Sem acento opcional, sem variações de caixa. Recomenda-se PascalCase ou palavras separadas por espaço, definidas uma vez no design doc.
3. **Um nome, um significado.** Se dois subdomínios têm o mesmo nome em domínios diferentes, o domínio desambigua.
4. **Tags espelham o nome.** Quando o backend permite tags ou labels, repita os segmentos como tags (`do11y.domain=Pedidos`, `do11y.subdomain=Checkout`, `do11y.level=N2`). Nome é para pessoas; tag é para máquinas.
5. **Mudou o domínio, muda o nome.** Renomear é barato; nome mentiroso é caro.

## Validação

A regra é verificável por expressão regular. Uma versão de referência para dashboards, alertas e SLOs (runbooks têm regra própria, `R-NN` no lugar do nível):

```regex
^\[Do11y\](\[[^\[\]]+\])?\[[^\[\]]+\]\[[^\[\]]+\]\[(N1|N2|N3|BIZ)\](\[(P1|P2|P3)\])? .+$
```

O validador de CI previsto no [roadmap](../comunidade/roadmap.md) aplica essa regra aos artefatos versionados no repositório e falha o PR que a quebra. O Scorecard aplica a mesma regra aos artefatos que já estão nos backends.
