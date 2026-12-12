/** A gig as shown on the public site. Sourced from the Setlists app DB. */
export interface PublicGig {
  id: string;
  /** ISO date, e.g. "2027-01-16" */
  date: string;
  /** Display time, e.g. "8:00 PM" */
  time?: string;
  venue: string;
  city: string;
  /** Private events show as "Private party" with no venue details */
  isPrivate?: boolean;
  detailsUrl?: string;
}

/** One song (or jam) in a published setlist. */
export interface SetlistEntry {
  title: string;
  /** Render a coral → after this entry (it melted into the next one) */
  segueToNext?: boolean;
  /** Render as a dashed sage "Jam" chip */
  isJam?: boolean;
}

export interface SetlistSet {
  /** "Set I", "Set II", "Enc." */
  label: string;
  entries: SetlistEntry[];
}

/** The most recent published setlist, shown as "Last night's trip". */
export interface PublishedSetlist {
  gigId: string;
  date: string;
  venue: string;
  sets: SetlistSet[];
}

export interface BandMember {
  name: string;
  /** Short label, e.g. "Guitar · Vox" */
  role: string;
  photo?: string;
}

export interface CollagePhoto {
  src?: string;
  alt: string;
  /** Placeholder label shown until a photo is supplied */
  label: string;
}
