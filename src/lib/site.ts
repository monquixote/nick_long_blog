export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path.startsWith('/')) return path;
  if (base && (path === base || path.startsWith(`${base}/`))) return path;
  return `${base}${path}`;
}

export const SITE = {
  title: "Nick Long's Blog",
  author: 'Nick Long',
  subtitle: 'Engineer & Musician',
  description:
    'Writing on software engineering, music, guitars, games, and technology by Nick Long.',
  url: 'https://nick-long.com',
  copyright: '© Nick Long',
  social: [
    {
      label: 'GitHub',
      href: 'https://github.com/monquixote',
      icon: 'github',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@monquixote',
      icon: 'youtube',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nick-long-aba90275/',
      icon: 'linkedin',
    },
    {
      label: 'Stack Overflow',
      href: 'https://stackoverflow.com/users/416338/nick-long',
      icon: 'stackoverflow',
    },
    {
      label: 'RSS Feed',
      href: '/rss.xml',
      icon: 'rss',
    },
  ],
} as const;
