# Glossário

| Termo | Definição |
| --- | --- |
| **BIZ** | Nível da taxonomia para o dashboard de negócio independente ([RFC 0001](../comunidade/rfcs/0001-dashboard-de-negocio-independente.md)). |
| **Baseline sazonal** | Detecção que compara o valor atual com o esperado para aquele horário e dia, aprendido do histórico. |
| **Bounded context** | Em DDD, a fronteira dentro da qual um modelo e sua linguagem são consistentes. |
| **Burn rate** | Velocidade de consumo do error budget de um SLO. |
| **Cargo cult** | Copiar a forma (dashboards, alertas) sem entender o porquê. O framework existe, em parte, para evitar isso. |
| **Design doc simplificado** | Documento curto que planeja a observabilidade de um domínio ([template](../guias/design-doc.md)). |
| **Domínio** | Área de negócio principal atendida pelo sistema. Sinônimo de produto em organizações orientadas a produto. |
| **Hub and spoke** | Navegação em que um dashboard central linka os dashboards específicos e vice-versa. |
| **Linguagem ubíqua** | Em DDD, o vocabulário comum a negócio e tecnologia. No Do11y, é o vocabulário dos nomes de artefatos e métricas. |
| **Mapa de métricas N3** | Tabela produzida no refinamento de negócio que liga perguntas de negócio a indicadores, eventos de domínio e decisões ([refinamento de negócio](../fluxo/refinamento-de-negocio.md)). |
| **Medalha** | Nível de maturidade de um subdomínio: Bronze, Prata, Ouro, Diamante ([maturidade](../conceitos/maturidade.md)). |
| **MTTD / MTTR** | Tempo médio para detectar e para resolver um incidente. |
| **N1, N2, N3** | Níveis de observabilidade: técnico, funcionalidade e negócio ([níveis](../conceitos/niveis.md)). |
| **Pilares** | Dashboard, alerta e runbook ([pilares](../conceitos/pilares.md)). |
| **Revisão da métrica** | Conversa, de 2 a 4 semanas após o deploy, que decide se uma métrica N3 é mantida, mudada ou removida ([fluxo](../fluxo/index.md)). |
| **Runbook** | Documento que diz como diagnosticar e agir quando um alerta dispara ([runbooks](../guias/runbooks.md)). |
| **Safety net** | Alerta de limiar estático que complementa um baseline, para pegar problemas que o baseline "normaliza". |
| **Scorecard** | Ferramenta do ecossistema que mede adoção, conformidade, maturidade e eficiência ([Scorecard](../scorecard/index.md)). |
| **Subdomínio** | Subdivisão funcional de um domínio. Sinônimo de subproduto. |
| **Taxonomia** | Padrão de nomes dos artefatos ([taxonomia](./taxonomia.md)). |
