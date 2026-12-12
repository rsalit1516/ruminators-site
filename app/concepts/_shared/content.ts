export const band = {
  name: 'The Ruminators',
  tagline: 'for fans of the jam',
  welcome: 'Welcome to the show',
  intro: [
    'South Florida’s premier classic rock and jam band is for musical thrill seekers longing to tune in to the rock, rhythm and blues sessions of yesteryear. Blending signature licks and a unique spin from the ’60s onward, we’ll take you on a trip from the British Invasion to the Summer of Love and Freedom Rock to modern and contemporary tunes.',
    'No 3-minute AOR rule here! Dance and sway to a flashback guaranteed to stir your memories. Long and winding improvisational sessions weave a creative tapestry of phonic sensations that will leave you grateful you hopped on board — and hungry for more.',
  ],
  booking:
    'Looking for a fun, rockin’ act for your private event, house or block party, charity fundraiser or other rockin’ shindig? Give us a spin.',
  why: 'Why “The Ruminators”? Think about it — then send us a message…',
}

// Photo-to-name mapping for the two guitarists is unconfirmed (see PR for #5).
export const members = [
  { name: 'Rich Salit', role: 'Guitar & vocals', photo: '/concepts/members/guitar-1.webp' },
  { name: 'Scott Tunis', role: 'Guitar & vocals', photo: '/concepts/members/guitar-2.webp' },
  { name: 'Jon Gaiman', role: 'Keys & vocals', photo: '/concepts/members/keys.webp' },
  { name: 'Andrew Guerrero', role: 'Bass & vocals', photo: '/concepts/members/bass.webp' },
  { name: 'Jeff Zbar', role: 'Drums & vocals', photo: '/concepts/members/drums.webp' },
]

// Sample dates for the concepts only. Real gigs come from the setlists app's public feed (#9).
export const sampleGigs = [
  { date: '2027-01-15', day: 'Fri', start: '7pm', end: '11pm', venue: 'The Bungalow', city: 'Boynton Beach, FL' },
  { date: '2027-01-23', day: 'Sat', start: '7pm', end: '11pm', venue: 'Boca Tiki Bar', city: 'Boca Raton, FL' },
  { date: '2027-02-10', day: 'Wed', start: '6pm', end: '8pm', venue: 'The Walk', city: 'Coral Springs, FL' },
]

export const featuredVideo = { id: '4BiFoDGr-f8', title: 'Ophelia' }

export const social = [
  { label: 'Facebook', href: 'https://www.facebook.com/theruminatorsband' },
  { label: 'Instagram', href: 'https://www.instagram.com/the_ruminators_band' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCevEnYLr0ZmlkEFoutC1GxA' },
]

export const nav = ['Home', 'Events', 'Music', 'Contact']

export function formatGigDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`)
  return {
    month: d.toLocaleString('en-US', { month: 'short' }),
    day: d.getDate(),
  }
}
