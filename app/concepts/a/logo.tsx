const RAYS = Array.from({ length: 16 }, (_, i) => i * 22.5)

export function CowEmblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="The Ruminators cow emblem">
      <g fill="#e0a526">
        {RAYS.map((deg) => (
          <path key={deg} d="M60 60 L56 4 L64 4 Z" transform={`rotate(${deg} 60 60)`} opacity="0.55" />
        ))}
      </g>
      <circle cx="60" cy="60" r="44" fill="#f4ead5" stroke="#4a2e1f" strokeWidth="3" />
      <path d="M42 36 C30 32 22 22 24 12 C31 20 38 25 47 29 Z" fill="#f4ead5" stroke="#4a2e1f" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M78 36 C90 32 98 22 96 12 C89 20 82 25 73 29 Z" fill="#f4ead5" stroke="#4a2e1f" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="30" cy="50" rx="12" ry="6" transform="rotate(-25 30 50)" fill="#d9622b" stroke="#4a2e1f" strokeWidth="2.5" />
      <ellipse cx="90" cy="50" rx="12" ry="6" transform="rotate(25 90 50)" fill="#d9622b" stroke="#4a2e1f" strokeWidth="2.5" />
      <path d="M42 30 Q60 22 78 30 Q88 52 82 76 Q60 86 38 76 Q32 52 42 30 Z" fill="#ffffff" stroke="#4a2e1f" strokeWidth="3" strokeLinejoin="round" />
      <path d="M66 30 Q76 31 78 40 Q72 46 64 41 Q61 35 66 30 Z" fill="#4a2e1f" />
      <ellipse cx="60" cy="82" rx="21" ry="14" fill="#e9a07c" stroke="#4a2e1f" strokeWidth="3" />
      <ellipse cx="52" cy="82" rx="3" ry="4.5" fill="#4a2e1f" />
      <ellipse cx="68" cy="82" rx="3" ry="4.5" fill="#4a2e1f" />
      <circle cx="49" cy="54" r="9.5" fill="#2f6f6a" stroke="#4a2e1f" strokeWidth="3" />
      <circle cx="71" cy="54" r="9.5" fill="#2f6f6a" stroke="#4a2e1f" strokeWidth="3" />
      <path d="M58.5 53 Q60 50 61.5 53" fill="none" stroke="#4a2e1f" strokeWidth="3" />
      <path d="M44 51 Q46 48 49 48" fill="none" stroke="#f4ead5" strokeWidth="2" strokeLinecap="round" />
      <path d="M66 51 Q68 48 71 48" fill="none" stroke="#f4ead5" strokeWidth="2" strokeLinecap="round" />
      <path d="M76 90 Q86 92 94 86 M84 91 Q90 96 96 95 M80 91 Q84 99 90 101" fill="none" stroke="#5b8a3a" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
