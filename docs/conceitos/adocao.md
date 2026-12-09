# Estratégia de adoção

Um framework de observabilidade vale o quanto é adotado. E adoção por mandato, sem entendimento, produz *cargo cult*: dashboards copiados, alertas que ninguém entende, runbooks vazios.

## Princípios

1. **Convencer antes de mandar.** Mesmo quando há patrocínio da liderança, a adoção sustentável vem do time que entende o valor.
2. **Aprender aplicando.** O time constrói os próprios artefatos com apoio, em vez de receber prontos.
3. **Incremental.** Bronze primeiro. Ninguém precisa chegar a Diamante no primeiro trimestre.
4. **Adaptar ao contexto.** Um time de cadastro e um de transações têm riscos diferentes. O framework define o padrão; o design doc registra as adaptações.
5. **Medir com dado, não opinião.** O [Scorecard](../scorecard/index.md) mostra quem adotou o quê.

## Táticas

| Tática | Para quem | Objetivo |
| --- | --- | --- |
| Documentação estruturada (este repositório) | Todos | Fonte única, consultável por pessoas e agentes |
| Treinamento *hands-on* | Times adotando | Construir o N1 do próprio subdomínio durante a sessão |
| Apresentações técnicas (tech talks) | Engenharia | Mostrar casos reais, antes e depois |
| Apresentações executivas | Liderança, produto | Ligar o framework a MTTD, MTTR e impacto no cliente; conseguir patrocínio |
| Suporte direto aos times | Times adotando | Destravar dúvidas de domínio e de ferramenta |
| Times pioneiros | 1 a 3 times | Provar o valor e gerar exemplos internos |
| Agente de IA ([roadmap](../comunidade/roadmap.md)) | Times adotando | Reduzir o custo de gerar artefatos, mantendo a validação no CI |

## Etapas sugeridas numa organização

1. **Pioneiro.** Um time aplica o framework num subdomínio core e chega a Ouro. Gera o primeiro caso.
2. **Patrocínio.** Apresentação executiva com o caso e a proposta de métrica de adoção.
3. **Onda inicial.** Treinamentos *hands-on* com os times dos domínios mais críticos; meta de Bronze em todos.
4. **Escala.** Scorecard publicado; times evoluem medalhas; RFCs abertas para ajustes.
5. **Sustentação.** O framework vira parte do *definition of done* de funcionalidades novas e do design doc de serviços novos.

## Indicadores da adoção

Ver [Scorecard](../scorecard/index.md#indicadores). Resumo: cobertura (subdomínios com artefatos Do11y), conformidade (taxonomia e ligações), maturidade (medalhas) e eficiência (MTTD, MTTR, incidentes sem alerta, tempo para construir um dashboard).
