// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'K2V',
  tagline: 'Documentation officielle du réseau K2V',
  favicon: 'img/favicon.ico',

  url: 'https://doc.k2v.fr',
  baseUrl: '/',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'fr',
    locales: ['fr'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false, // on désactive le blog, inutile ici
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
      },
      navbar: {
        title: 'K2V',
        logo: {
          alt: 'Logo K2V',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentation',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              { label: 'Connexion', to: '/connexion/java' },
              { label: 'Règles', to: '/regles' },
              { label: 'FAQ', to: '/faq' },
            ],
          },
          {
            title: 'Communauté',
            items: [
              { label: 'Discord', href: 'https://discord.gg/T7pgcZJXk' },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} K2V — Tous droits réservés`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
