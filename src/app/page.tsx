import { fetchGuestbookPage } from "@/actions/guestbook";
import { LandingClient } from "@/components/sections/LandingClient";
import { PROFILE } from "@/data/portfolio";

export const revalidate = 60;

export default async function HomePage() {
  const guestbook = await fetchGuestbookPage(0, 10);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.role,
    email: `mailto:${PROFILE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bandung",
      addressRegion: "Jawa Barat",
      addressCountry: "ID",
    },
    sameAs: PROFILE.socials
      .map((s) => s.url)
      .filter((u) => u.startsWith("https://")),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingClient
        initialComments={guestbook.items}
        initialTotal={guestbook.totalCount}
        initialHasMore={guestbook.hasMore}
      />
    </>
  );
}
