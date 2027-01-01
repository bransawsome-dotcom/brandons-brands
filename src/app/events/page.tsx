import type { Metadata } from "next";
import Link from "next/link";
import { loadEvents, splitEvents } from "@/lib/events";
import EventsView from "@/app/events/EventsView";
import NewsletterSignup from "@/components/NewsletterSignup";
import { SITE_URL } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Watch Fairs & Events 2027: Microbrand Shows and Meetups | Brandon's Brands",
  description:
    "Upcoming watch fairs, microbrand watch shows and collector meetups in 2027, in New York, New Jersey and around the world, with dates, venues and links to each event's own site.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  const events = await loadEvents();
  const { upcoming } = splitEvents(events);
  const jsonLd = upcoming.slice(0, 10).map((e) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    startDate: e.starts_at,
    ...(e.ends_at ? { endDate: e.ends_at } : {}),
    eventAttendanceMode: e.online ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: e.online
      ? { "@type": "VirtualLocation", url: e.link ?? `${SITE_URL}/events` }
      : { "@type": "Place", name: e.location ?? "New Jersey", address: e.location ?? "New Jersey" },
    description: e.description ?? e.title,
    url: e.link ?? `${SITE_URL}/events#${e.id}`,
  }));
  return (
    <div className="mx-auto w-full max-w-4xl px-0 py-4 sm:px-6 sm:py-10">
      {jsonLd.length ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /> : null}
      <section className="rounded-md border border-hairline bg-raised shadow-card p-5 sm:p-8">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">Events</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl">Upcoming watch events</h1>
        <p className="mt-2 text-sm leading-6 text-ink/80">
          Microbrand watch fairs, watch shows and collector meetups worth knowing about, near New Jersey and around the world. These events are run by
          their own organizers, not by Brandon&apos;s Brands: get tickets and RSVP on each event&apos;s own site. Going? Tell other collectors in the{" "}
          <Link href="/forum?subject=clubs" className="text-gold hover:text-gold-bright">
            Watch Clubs & Meetups forum
          </Link>
          . Following the big spring launches? Read the{" "}
          <Link href="/learn/watches-and-wonders-2027" className="text-gold hover:text-gold-bright">
            Watches and Wonders 2027 guide
          </Link>
          .
        </p>
      </section>
      <EventsView initial={events} />
      <NewsletterSignup source="events" compact className="mt-10" />
    </div>
  );
}
