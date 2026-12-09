# Design doc simplificado

Um documento curto, por domínio ou subdomínio, que planeja a observabilidade antes de construir. Fica versionado junto com os artefatos e é a fonte que o [Scorecard](../scorecard/index.md) usa para os critérios que não dá para inferir dos backends.

## Template

```markdown
---
dominio: Pedidos
subdominios: [Checkout, Devolução]
time: squad-checkout
medalha_atual: Bronze
medalha_alvo: Ouro
ultima_revisao: AAAA-MM-DD
---

# Observabilidade: Pedidos

## 1. Mapa do domínio
| Subdomínio | Tipo (core/suporte/genérico) | Componentes | Dependências externas |

## 2. Funcionalidades críticas (N2)
| Funcionalidade | Por que é crítica | Métrica de sucesso | Latência aceitável |

## 3. Indicadores de negócio (N3)
| Indicador | Definição | Fonte (evento de domínio) | Sazonalidade | Quem usa |

## 4. Dashboards
| Nome (taxonomia) | Tipo | Nível | Público |

## 5. Alertas
| Nome (taxonomia) | Detecção | Severidade | Runbook | Painel |

## 6. SLOs (Diamante)
| Funcionalidade | SLI | Objetivo | Janela |

## 7. Adaptações ao framework
O que este domínio faz diferente do padrão, e por quê.

## 8. Plano de medalhas
| Medalha | Critérios faltantes | Prazo |

## 9. Critérios declarados
- [ ] Produto reconhece e usa o dashboard de N3 (quem confirmou, quando)
- [ ] Runbooks revisados após o último incidente
```

## Regras

- Curto: se passar de duas páginas, quebre por subdomínio.
- Revisado a cada mudança relevante do domínio ou a cada ciclo de planejamento.
- A seção 3 (indicadores de negócio) é alimentada pelos [mapas de métricas N3](../fluxo/refinamento-de-negocio.md) feitos no refinamento de cada funcionalidade.
- Mudança de padrão do framework não vai no design doc; vai em [RFC](../comunidade/rfcs/index.md).
