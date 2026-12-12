import Link from 'next/link'

export function BackToConcepts() {
  return (
    <Link
      href="/concepts"
      className="fixed right-3 bottom-3 z-50 inline-flex min-h-11 items-center rounded-full bg-black/80 px-4 text-sm font-medium text-white shadow-lg backdrop-blur hover:bg-black"
    >
      ← All concepts
    </Link>
  )
}
