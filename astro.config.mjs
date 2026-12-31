// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// False hides the docs from Google and other search engines. On since 31 Dec 2026.
const ALLOW_SEARCH_ENGINES = true;

const group = (label, app, sections) => ({
  label,
  collapsed: true,
  items: sections.flatMap(([title, slugs]) =>
    title
      ? [{ label: title, items: slugs.map((s) => `${app}/${s}`) }]
      : slugs.map((s) => `${app}/${s}`),
  ),
});

export default defineConfig({
  site: 'https://docs.lohixsolutions.com',
  integrations: [
    starlight({
      title: 'Lohix Docs',
      description: 'Install, set up and use Lohix apps for Salesforce.',
      logo: { src: './src/assets/logo.png', alt: '' },
      favicon: '/lohix-icon.png',
      head: ALLOW_SEARCH_ENGINES
        ? []
        : [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } }],
      customCss: [
        '@fontsource/inter/400.css',
        '@fontsource/inter/500.css',
        '@fontsource/inter/600.css',
        '@fontsource/sora/600.css',
        '@fontsource/sora/700.css',
        './src/styles/lohix.css',
      ],
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/Empty.astro',
        Sidebar: './src/components/Sidebar.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        SocialIcons: './src/components/ContactLink.astro',
        PageTitle: './src/components/PageTitle.astro',
        Footer: './src/components/Footer.astro',
      },
      sidebar: [
        group('Notifier', 'notifier', [
          ['Get started', ['overview', 'install', 'permissions', 'start-monitoring']],
          ['For admins', ['manage-rules', 'settings', 'flows', 'upgrade-uninstall']],
          ['For users', ['user-guide', 'usage-analysis']],
          ['Help', ['faq', 'troubleshooting', 'data-privacy']],
        ]),
        group('Data Migration Manager', 'data-migration-manager', [
          ['Get started', ['overview', 'install', 'permissions', 'connect-a-target-org']],
          [
            'Migrate data',
            ['what-gets-copied', 'run-a-migration', 'avoid-duplicates', 'templates', 'follow-and-fix'],
          ],
          ['For admins', ['approvals', 'admin-settings', 'uninstall']],
          ['Help', ['faq', 'troubleshooting', 'data-privacy']],
        ]),
        group('Lohix Alerts (beta)', 'alerts', [
          ['Get started', ['overview', 'choose-connection', 'install', 'permissions']],
          ['Connect Teams', ['connect-a-channel', 'teams-bot']],
          ['Send messages', ['create-rules', 'templates', 'send-to-teams-button', 'flows']],
          ['For admins', ['settings', 'uninstall']],
          ['Help', ['faq', 'troubleshooting', 'data-privacy']],
        ]),
        group('Lohix Core', 'core', [
          [null, ['overview', 'install', 'logs', 'banner', 'upgrade-uninstall', 'faq']],
        ]),
      ],
    }),
  ],
});
