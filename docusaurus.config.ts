import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Curso Básico de AWS',
  tagline: 'Aprende Amazon Web Services desde cero',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://rpalomares1969.github.io',
  baseUrl: '/curso-basico-aws/',

  organizationName: 'rpalomares1969',
  projectName: 'curso-basico-aws',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'curso',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Curso AWS Básico',
      logo: {
        alt: 'Logo del Curso AWS Básico',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'courseSidebar',
          position: 'left',
          label: 'Curso',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Curso',
          items: [
            {
              label: 'Comenzar el Curso',
              to: '/curso/introduccion-cloud-aws',
            },
          ],
        },
        {
          title: 'Recursos',
          items: [
            {
              label: 'Documentación AWS',
              href: 'https://docs.aws.amazon.com/',
            },
            {
              label: 'AWS Free Tier',
              href: 'https://aws.amazon.com/free/',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Curso Básico de AWS. Construido con Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
