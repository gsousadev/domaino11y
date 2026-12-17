import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

const repo = 'https://github.com/gsousadev/domaino11y'

export default withMermaid(
  defineConfig({
    lang: 'pt-BR',
    title: 'Do11y',
    titleTemplate: ':title · Do11y',
    description:
      'Observabilidade orientada a domínio, como código. Dashboards, alertas e runbooks organizados por domínio de negócio.',
    base: '/domaino11y/',
    cleanUrls: true,
    lastUpdated: true,
    srcExclude: ['**/README.md'],

    head: [
      ['link', { rel: 'icon', type: 'image/svg+xml', href: '/domaino11y/logo.svg' }],
      ['meta', { name: 'theme-color', content: '#e8590c' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:title', content: 'Do11y · Observabilidade orientada a domínio' }],
    ],

    themeConfig: {
      logo: '/logo.svg',
      siteTitle: 'Do11y',

      nav: [
        { text: 'Começando', link: '/comecando/introducao', activeMatch: '/comecando/' },
        {
          text: 'Framework',
          activeMatch: '/(conceitos|guias|fluxo|referencia)/',
          items: [
            { text: 'Conceitos', link: '/conceitos/dominios' },
            { text: 'Guias', link: '/guias/dashboards' },
            { text: 'Fluxo de desenvolvimento', link: '/fluxo/' },
            { text: 'Referência', link: '/referencia/taxonomia' },
          ],
        },
        { text: 'Scorecard', link: '/scorecard/', activeMatch: '/scorecard/' },
        { text: 'RFCs', link: '/comunidade/rfcs/', activeMatch: '/comunidade/rfcs/' },
        {
          text: 'v0 · conceito',
          items: [
            { text: 'Roadmap', link: '/comunidade/roadmap' },
            { text: 'Como contribuir', link: '/comunidade/contribuindo' },
          ],
        },
      ],

      sidebar: [
        {
          text: 'Começando',
          items: [
            { text: 'Introdução', link: '/comecando/introducao' },
            { text: 'Início rápido', link: '/comecando/inicio-rapido' },
            { text: 'Visão e princípios', link: '/comecando/visao' },
            { text: 'Mapa do framework', link: '/comecando/framework' },
            { text: 'Exemplo completo', link: '/comecando/exemplo' },
          ],
        },
        {
          text: 'Conceitos',
          collapsed: false,
          items: [
            { text: 'Domínios e subdomínios', link: '/conceitos/dominios' },
            { text: 'Níveis de observabilidade', link: '/conceitos/niveis' },
            { text: 'Pilares', link: '/conceitos/pilares' },
            { text: 'Maturidade', link: '/conceitos/maturidade' },
            { text: 'Estratégia de adoção', link: '/conceitos/adocao' },
          ],
        },
        {
          text: 'Guias',
          collapsed: false,
          items: [
            { text: 'Dashboards', link: '/guias/dashboards' },
            { text: 'Alertas', link: '/guias/alertas' },
            { text: 'Runbooks', link: '/guias/runbooks' },
            { text: 'Telemetria com OpenTelemetry', link: '/guias/telemetria' },
            { text: 'Design doc', link: '/guias/design-doc' },
          ],
        },
        {
          text: 'Fluxo de desenvolvimento',
          collapsed: false,
          items: [
            { text: 'Visão geral', link: '/fluxo/' },
            { text: 'Refinamento de negócio', link: '/fluxo/refinamento-de-negocio' },
            { text: 'Refinamento técnico', link: '/fluxo/refinamento-tecnico' },
          ],
        },
        {
          text: 'Referência',
          collapsed: false,
          items: [
            { text: 'Taxonomia de nomes', link: '/referencia/taxonomia' },
            { text: 'Glossário', link: '/referencia/glossario' },
          ],
        },
        {
          text: 'Scorecard',
          collapsed: true,
          items: [{ text: 'Visão geral', link: '/scorecard/' }],
        },
        {
          text: 'Comunidade',
          collapsed: true,
          items: [
            { text: 'Roadmap', link: '/comunidade/roadmap' },
            { text: 'Como contribuir', link: '/comunidade/contribuindo' },
            {
              text: 'RFCs',
              link: '/comunidade/rfcs/',
              items: [
                { text: '0001 · Dashboard de negócio', link: '/comunidade/rfcs/0001-dashboard-de-negocio-independente' },
                { text: 'Template', link: '/comunidade/rfcs/0000-template' },
              ],
            },
          ],
        },
      ],

      socialLinks: [{ icon: 'github', link: repo }],

      editLink: {
        pattern: `${repo}/edit/main/docs/:path`,
        text: 'Editar esta página no GitHub',
      },

      search: {
        provider: 'local',
        options: {
          translations: {
            button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
            modal: {
              displayDetails: 'Mostrar detalhes',
              resetButtonTitle: 'Limpar busca',
              backButtonTitle: 'Fechar busca',
              noResultsText: 'Nenhum resultado para',
              footer: {
                selectText: 'selecionar',
                navigateText: 'navegar',
                closeText: 'fechar',
              },
            },
          },
        },
      },

      outline: { level: [2, 3], label: 'Nesta página' },
      docFooter: { prev: 'Anterior', next: 'Próxima' },
      lastUpdated: { text: 'Atualizado em' },
      returnToTopLabel: 'Voltar ao topo',
      sidebarMenuLabel: 'Menu',
      darkModeSwitchLabel: 'Tema',
      lightModeSwitchTitle: 'Mudar para o tema claro',
      darkModeSwitchTitle: 'Mudar para o tema escuro',
      notFound: {
        title: 'Página não encontrada',
        quote: 'Nenhum alerta disparou, mas esta página também não existe.',
        linkText: 'Voltar ao início',
      },

      footer: {
        message: 'Status: conceito (v0). Documentação em português do Brasil. Licença Apache 2.0.',
        copyright: 'domainO11y · Do11y',
      },
    },

    mermaid: {},
  }),
)
