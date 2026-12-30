import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Flame, HandHeart, MapPin, Phone, Soup } from "lucide-react";

import heroMomos from "@/assets/hero-momos.jpg";
import friedMomos from "@/assets/dish-fried-momos.jpg";
import noodles from "@/assets/dish-noodles.jpg";
import manchurian from "@/assets/dish-manchurian.jpg";
import { Button } from "@/components/ui/button";
import { cafe, directionsUrl } from "@/lib/cafe";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vaishalee Momo Story | Fresh Momos & Chinese Cafe" },
      {
        name: "description",
        content:
          "Vaishalee Momo Story is a cafe for hand-folded momos and Indo-Chinese favourites: steamed, fried, kurkure and tandoori momos, noodles, rice and more.",
      },
      { property: "og:title", content: "Vaishalee Momo Story | Fresh Momos & Chinese Cafe" },
      {
        property: "og:description",
        content: "Hand-folded momos and Indo-Chinese favourites, cooked fresh for every order.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const signatures = [
  {
    image: friedMomos,
    name: "Schezwan Chilli Momos",
    text: "Pan-fried, then tossed in our fiery house schezwan.",
    price: 150,
  },
  {
    image: noodles,
    name: "Veg Hakka Noodles",
    text: "Street-style noodles with crunchy vegetables.",
    price: 120,
  },
  {
    image: manchurian,
    name: "Veg Manchurian",
    text: "Soft vegetable balls in dark soy-garlic gravy.",
    price: 140,
  },
];

const styles = ["Steamed", "Fried", "Kurkure", "Tandoori", "Schezwan", "Afghani", "Hakka", "Manchurian"];

const promises = [
  {
    icon: HandHeart,
    title: "Folded by hand",
    text: "Every momo is filled and pleated in our kitchen, never bought frozen.",
  },
  {
    icon: Flame,
    title: "Cooked to order",
    text: "Your plate goes into the steamer or wok only after you ask for it.",
  },
  {
    icon: Soup,
    title: "Chutney with a kick",
    text: "Our red chilli chutney is ground fresh each morning.",
  },
];

function Index() {
  return (
    <>
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 md:grid-cols-2 md:gap-12 md:pb-20 md:pt-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Chinese · Momos · Made fresh
            </p>
            <h1 className="mt-5 text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">
              Every momo has a <em className="font-bold text-primary">story.</em>
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              At {cafe.name} we fold, steam and fry momos the slow way, and toss up the Chinese
              dishes you crave alongside them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="xl">
                <Link to="/menu">
                  See the menu
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <a href={cafe.phoneHref}>
                  <Phone />
                  Call us
                </a>
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <img
              src={heroMomos}
              alt="A bamboo steamer of fresh steamed momos with red chilli chutney"
              width={1000}
              height={1067}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-warm md:aspect-square lg:aspect-[5/6]"
            />
            <div className="absolute -bottom-5 left-4 flex size-28 -rotate-12 flex-col items-center justify-center rounded-full bg-accent text-center text-accent-foreground shadow-lg sm:-left-6 sm:size-32">
              <span className="text-[0.65rem] font-semibold uppercase tracking-widest">from</span>
              <span className="font-display text-3xl font-black leading-none">₹90</span>
              <span className="text-[0.65rem] font-semibold uppercase tracking-widest">a plate</span>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Momo styles" className="bg-primary text-primary-foreground">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-4 font-display text-lg font-bold italic sm:px-6 sm:text-xl">
          {styles.map((style) => (
            <li key={style} className="flex items-center gap-6">
              {style}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Crowd favourites
            </p>
            <h2 className="mt-2 text-4xl font-black sm:text-5xl">Plates people come back for</h2>
          </div>
          <Button asChild variant="link" className="px-0 text-base">
            <Link to="/menu">
              Full menu <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {signatures.map((dish) => (
            <article
              key={dish.name}
              className="overflow-hidden rounded-3xl border border-border bg-card"
            >
              <img
                src={dish.image}
                alt={dish.name}
                width={800}
                height={800}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
                  <h3 className="text-xl font-bold">{dish.name}</h3>
                  <span className="font-display text-xl font-bold text-primary">₹{dish.price}</span>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">{dish.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Our story
          </p>
          <h2 className="mt-2 max-w-2xl text-4xl font-black sm:text-5xl">
            Simple food, made with a lot of care.
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {promises.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t border-ink-foreground/15 pt-6">
                <Icon className="size-7 text-accent" aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-bold">{title}</h3>
                <p className="mt-2 text-ink-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-8 rounded-[2rem] bg-secondary p-6 sm:p-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-4xl font-black sm:text-5xl">Come hungry.</h2>
            <p className="mt-3 max-w-sm text-muted-foreground">
              Drop in for a quick plate or bring the whole gang. We are open every day.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="xl">
                <a href={directionsUrl} target="_blank" rel="noreferrer">
                  <MapPin />
                  Get directions
                </a>
              </Button>
              <Button asChild size="xl" variant="ink">
                <Link to="/visit">Visit details</Link>
              </Button>
            </div>
          </div>
          <dl className="space-y-5 text-sm">
            <div className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-semibold">Opening hours</dt>
                {cafe.hours.map((slot) => (
                  <dd key={slot.days} className="text-muted-foreground">
                    {slot.days}: {slot.time}
                  </dd>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-semibold">Address</dt>
                {cafe.addressLines.map((line) => (
                  <dd key={line} className="text-muted-foreground">
                    {line}
                  </dd>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-semibold">Phone</dt>
                <dd>
                  <a href={cafe.phoneHref} className="text-muted-foreground hover:text-primary">
                    {cafe.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
