export type NavItem = { href: string; label: string; emphasis?: boolean }

export const navItems: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/events', label: 'Events' },
  { href: '/music', label: 'Music' },
  { href: '/contact', label: 'Contact', emphasis: true },
]

export function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}
