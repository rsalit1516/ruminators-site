import type { BandMember, CollagePhoto, PublicGig, PublishedSetlist } from "@/types/site";

/* Copy and placeholders. Replace bracketed values / wire gigs + setlist to the Setlists DB. */

export const hero = {
  kicker: "For fans of the jam · South Florida",
  title: "The Ruminators",
  subline: "Songs worth chewing on, played the long way around.",
  body:
    "Classic rock and rhythm & blues from the British Invasion through the Summer of Love to newer tunes, with room to wander between them.",
};

export const collagePhotos: CollagePhoto[] = [
  { label: "On stage", alt: "The Ruminators on stage" },
  { label: "Guitars up close", alt: "Guitars close-up" },
  { label: "The crowd", alt: "The crowd dancing" },
  { label: "Keys", alt: "Keys" },
  { label: "Drums", alt: "Drums" },
];

export const bandMembers: BandMember[] = [
  { name: "Rich Salit", role: "Guitar · Vox" },
  { name: "Scott Tunis", role: "Guitar · Vox" },
  { name: "Jon Gaiman", role: "Keys · Vox" },
  { name: "Andrew Guerrero", role: "Bass · Vox" },
  { name: "Jeff Zbar", role: "Drums · Vox" },
];

export const placeholderGigs: PublicGig[] = [
  { id: "1", date: "[YYYY-MM-DD]", time: "[Time]", venue: "[Venue name]", city: "[City, FL]" },
  { id: "2", date: "[YYYY-MM-DD]", time: "[Time]", venue: "[Venue name]", city: "[City, FL]" },
  { id: "3", date: "[YYYY-MM-DD]", time: "[Time]", venue: "[Venue name]", city: "[City, FL]" },
];

export const placeholderSetlist: PublishedSetlist = {
  gigId: "0",
  date: "[DATE]",
  venue: "[VENUE]",
  sets: [
    {
      label: "Set I",
      entries: [
        { title: "[Opener]" },
        { title: "[Song]", segueToNext: true },
        { title: "[Song]" },
        { title: "[Song]" },
        { title: "[Song]" },
      ],
    },
    {
      label: "Set II",
      entries: [
        { title: "[Song]", segueToNext: true },
        { title: "Jam", isJam: true, segueToNext: true },
        { title: "[Song]" },
        { title: "[Song]" },
        { title: "[Closer]" },
      ],
    },
    { label: "Enc.", entries: [{ title: "[Encore]" }] },
  ],
};

export const social = {
  facebook: "#",   // [FACEBOOK URL]
  instagram: "#",  // [INSTAGRAM URL]
  youtube: "#",    // [YOUTUBE URL]
};

export const youtubeEmbedId = ""; // [YOUTUBE VIDEO ID]
