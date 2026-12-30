import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cafe, directionsUrl } from "@/lib/cafe";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [
      { title: "Visit Us | Vaishalee Momo Story" },
      {
        name: "description",
        content:
          "Find Vaishalee Momo Story: address, opening hours, phone number and directions to the cafe.",
      },
      { property: "og:title", content: "Visit Us | Vaishalee Momo Story" },
      {
        property: "og:description",
        content: "Address, opening hours, phone number and directions to the cafe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: VisitPage,
});

function VisitPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-10 sm:px-6 md:pt-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Visit us</p>
      <h1 className="mt-2 text-5xl font-black sm:text-6xl">Pull up a chair</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Walk in any day of the week. No booking needed, just an appetite.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-border bg-card p-6">
          <MapPin className="size-7 text-primary" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-bold">Address</h2>
          <address className="mt-2 not-italic text-muted-foreground">
            {cafe.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <Button asChild className="mt-5 rounded-full">
            <a href={directionsUrl} target="_blank" rel="noreferrer">
              Get directions
            </a>
          </Button>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6">
          <Clock className="size-7 text-primary" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-bold">Opening hours</h2>
          <dl className="mt-2 space-y-2 text-muted-foreground">
            {cafe.hours.map((slot) => (
              <div key={slot.days}>
                <dt className="font-medium text-foreground">{slot.days}</dt>
                <dd>{slot.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-3xl bg-primary p-6 text-primary-foreground">
          <Phone className="size-7" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-bold">Call us</h2>
          <p className="mt-2 text-primary-foreground/85">
            For takeaway orders, party orders or any question.
          </p>
          <Button asChild variant="secondary" className="mt-5 rounded-full">
            <a href={cafe.phoneHref}>{cafe.phoneDisplay}</a>
          </Button>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-secondary p-6 sm:p-8">
        <p className="font-display text-2xl font-bold sm:text-3xl">Not sure what to order?</p>
        <Button asChild size="xl" variant="ink">
          <Link to="/menu">Browse the menu</Link>
        </Button>
      </div>
    </div>
  );
}
