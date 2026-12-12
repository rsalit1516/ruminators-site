import { SiteNav } from "@/components/site/SiteNav";
import {
  Hero,
  ShowsSection,
  SetlistSection,
  BandSection,
  MusicSignup,
  BookingCta,
  SiteFooter,
} from "@/components/site/Sections";
import {
  hero,
  collagePhotos,
  bandMembers,
  placeholderGigs,
  placeholderSetlist,
  social,
  youtubeEmbedId,
} from "@/lib/site-content";

// Revalidate every 5 minutes once gigs/setlists come from the Setlists DB.
export const revalidate = 300;

export default async function HomePage() {
  // TODO: replace with server-side queries against the Setlists DB (Azure SQL):
  //   const gigs = await getUpcomingPublicGigs(3);
  //   const setlist = await getLatestPublishedSetlist();
  const gigs = placeholderGigs;
  const setlist = placeholderSetlist;

  return (
    <div className="min-h-screen overflow-hidden">
      <SiteNav />
      <Hero {...hero} photos={collagePhotos} />
      <ShowsSection gigs={gigs} />
      <SetlistSection setlist={setlist} />
      <BandSection members={bandMembers} />
      <MusicSignup youtubeId={youtubeEmbedId} />
      <BookingCta />
      <SiteFooter social={social} />
    </div>
  );
}
