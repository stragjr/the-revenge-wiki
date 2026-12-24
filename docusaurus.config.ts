import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// In GitHub Actions, GITHUB_REPOSITORY is "owner/repo", so the URL, base path and
// GitHub links follow the repository automatically. Edit the fallback for local use.
const [owner, repo] = (
  process.env.GITHUB_REPOSITORY || 'YOUR_GITHUB_USERNAME/the-revenge-wiki'
).split('/');
const repoUrl = `https://github.com/${owner}/${repo}`;
const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

const config: Config = {
  title: 'The Revenge Wiki',
  tagline: 'The Official Paradox SMP Faction Encyclopedia',
  favicon: 'img/logo.svg',
  url: `https://${owner.toLowerCase()}.github.io`,
  baseUrl: isUserSite ? '/' : `/${repo}/`,
  organizationName: owner,
  projectName: repo,
  trailingSlash: false,
  future: {v4: true},
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},
  i18n: {defaultLocale: 'en', locales: ['en']},
  customFields: {wikiVersion: '1.0', repoUrl},

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {hashed: true, indexBlog: false, docsRouteBasePath: 'wiki', highlightSearchTermsOnTargetPage: true},
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'wiki',
          sidebarPath: './sidebars.ts',
          editUrl: `${repoUrl}/edit/main/`,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {defaultMode: 'dark', disableSwitch: true, respectPrefersColorScheme: false},
    navbar: {
      title: 'The Revenge',
      logo: {alt: 'The Revenge crest', src: 'img/logo.svg'},
      items: [
        {to: '/wiki', label: 'Wiki Explorer', position: 'left', activeBaseRegex: '/wiki/?$'},
        {to: '/wiki/members/iampeakmc', label: 'Members', position: 'left'},
        {to: '/wiki/combat/orbital-lancing', label: 'Combat', position: 'left'},
        {to: '/wiki/weapons/legendary-arsenal', label: 'Weapons', position: 'left'},
        {to: '/wiki/technology/orbitalstrikes', label: 'Technology', position: 'left'},
        {to: '/wiki/faction/history', label: 'History', position: 'left'},
        {href: repoUrl, label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'The Revenge',
          items: [
            {label: 'Faction & Leadership', to: '/wiki/faction/leadership'},
            {label: 'Members', to: '/wiki/members/iampeakmc'},
            {label: 'Faction History', to: '/wiki/faction/history'},
          ],
        },
        {
          title: 'Arsenal',
          items: [
            {label: 'PvP Combat Styles', to: '/wiki/combat/orbital-lancing'},
            {label: 'Legendary Weapons', to: '/wiki/weapons/legendary-arsenal'},
            {label: 'Technology', to: '/wiki/technology/orbitalstrikes'},
          ],
        },
        {
          title: 'Paradox SMP',
          items: [
            {label: 'Wiki Version 1.0', to: '/wiki'},
            {label: 'GitHub Repository', href: repoUrl},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} The Revenge · Paradox SMP. Not affiliated with or endorsed by Mojang or Microsoft.`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
