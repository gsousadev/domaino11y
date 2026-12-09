# Dashboards

## Tipos

| Tipo | Nível | Para quê | Público |
| --- | --- | --- | --- |
| **Semáforo** | resumo de N1 a N3 | Responder em 5 segundos "está tudo bem?". Verde, amarelo e vermelho por subdomínio ou funcionalidade. Bom para telão de operação. | Operação, plantão |
| **Troubleshooting** | N1 + N2 | Diagnosticar: saúde técnica, funcionalidades críticas, dependências e cache, com correlação a deploys, logs e traces. | Time dono, plantão |
| **Negócio do subdomínio** | N3 | Acompanhar os indicadores de negócio do subdomínio e detectar falhas silenciosas. | Time dono, produto |
| **Negócio (`BIZ`)** | agrega N3 | Leitura executiva de um ou mais subdomínios ([RFC 0001](../comunidade/rfcs/0001-dashboard-de-negocio-independente.md)). | Produto, liderança |

Nem todo subdomínio precisa de todos. O mínimo é o de troubleshooting (N1 + N2); o semáforo e o de negócio entram conforme a [maturidade](../conceitos/maturidade.md).

## Conteúdo mínimo por nível

**N1:** disponibilidade, throughput total, latência por percentil, taxa de erro (4xx, 5xx, 404), saturação, saúde das dependências.

**N2:** para cada funcionalidade crítica, taxa de sucesso, latência e volume. Cache: taxa de acerto. Assíncrono: lag, idade da mensagem mais antiga, DLQ.

**N3:** os indicadores do domínio definidos no design doc, com comparação com o período anterior equivalente (mesma hora na semana passada, por exemplo).

## Boas práticas

- **De cima para baixo.** O painel mais importante no topo; detalhe embaixo.
- **Blocos com título na linguagem do domínio.** "Autorização de pagamento", e não "POST /v2/payments".
- **Unidade e janela explícitas** em cada painel.
- **Marcação de eventos:** deploys, mudanças de feature flag e incidentes sobrepostos aos gráficos.
- **Mesma consulta do alerta.** Todo alerta tem um painel correspondente com a consulta idêntica.
- **Navegação *hub and spoke*.** Um dashboard de domínio (`[Geral]`) funciona como hub, com links para os dashboards dos subdomínios; cada subdomínio linka de volta e para os vizinhos.
- **Ambientes separados com o mesmo layout.** O mesmo dashboard, como código, em homologação e produção, mudando só a variável de ambiente.
- **Sem painel órfão.** Se ninguém sabe dizer qual decisão um painel apoia, ele sai.

## Como código

Dashboards vivem no repositório do time (ou num repositório de observabilidade), no formato nativo do backend (por exemplo, JSON do Grafana) ou gerados por ferramenta (Jsonnet, Grafonnet, Terraform). O PR passa pelo validador de taxonomia antes de chegar ao backend.
