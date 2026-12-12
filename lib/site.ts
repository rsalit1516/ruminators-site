export type NavItem = { href: string; label: string; emphasis?: boolean }

export const navItems: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/events', label: 'Events' },
  { href: '/music', label: 'Music' },
  { href: '/contact', label: 'Contact', emphasis: true },
]

// Moves into content/ with the content loaders (#7).
export const socialLinks: NavItem[] = [
  { href: 'https://www.facebook.com/theruminatorsband', label: 'Facebook' },
  { href: 'https://www.instagram.com/the_ruminators_band', label: 'Instagram' },
  { href: 'https://www.youtube.com/channel/UCevEnYLr0ZmlkEFoutC1GxA', label: 'YouTube' },
]

export function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}
