# Como contribuir

- **Correções e exemplos:** PR direto.
- **Mudanças no framework** (taxonomia, níveis, critérios de maturidade, novos artefatos): abra uma [RFC](./rfcs/index.md).
- **Idioma:** a documentação está em português do Brasil por enquanto.
- **Sem dados reais de empresas:** exemplos usam domínios fictícios. Não inclua nomes internos, prints, consultas ou números de organizações reais.

## Rodando a documentação localmente

O site é gerado com [VitePress](https://vitepress.dev/) a partir de `docs/`. Requer Node 20 ou superior.

```bash
npm ci
npm run docs:dev      # servidor local com hot reload
npm run docs:build    # build de produção em docs/.vitepress/dist
```

- Página nova entra na sidebar em `docs/.vitepress/config.mts`.
- Links entre páginas são relativos e apontam para o `.md` (`../guias/alertas.md`); o build falha se algum link estiver quebrado.
- O deploy para o GitHub Pages roda a cada push na `main` (`.github/workflows/docs.yml`).
