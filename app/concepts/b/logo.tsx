export function WaveBubble({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="The Ruminators thought-wave emblem" fill="none" strokeLinecap="round">
      <circle cx="66" cy="50" r="40" stroke="#ff3d8b" strokeWidth="5" />
      <path d="M40 50 h6 l5 -14 l7 28 l7 -36 l7 44 l7 -30 l6 16 l5 -8 h8" stroke="#3ee6ff" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="26" cy="96" r="8" stroke="#ff3d8b" strokeWidth="4.5" />
      <circle cx="11" cy="113" r="4" stroke="#ff3d8b" strokeWidth="3.5" />
    </svg>
  )
}

export function StageWordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="block text-[0.42em] tracking-[0.6em] text-[#3ee6ff]">THE</span>
      <span className="block">RUMINATORS</span>
    </span>
  )
}
