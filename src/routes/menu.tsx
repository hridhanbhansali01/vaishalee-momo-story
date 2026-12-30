import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { VegMark } from "@/components/veg-mark";
import { cafe, menu } from "@/lib/cafe";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu | Vaishalee Momo Story" },
      {
        name: "description",
        content:
          "The full Vaishalee Momo Story menu with prices: steamed, fried, kurkure and tandoori momos, noodles, fried rice, Chinese starters and soups.",
      },
      { property: "og:title", content: "Menu | Vaishalee Momo Story" },
      {
        property: "og:description",
        content: "Momos, noodles, fried rice, Chinese starters and soups, with prices.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6 md:pt-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Our menu</p>
      <h1 className="mt-2 text-5xl font-black sm:text-6xl">Pick your plate</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Everything is cooked fresh when you order. Tell us if you like it extra spicy.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <VegMark veg /> Vegetarian
        </span>
        <span className="inline-flex items-center gap-2">
          <VegMark veg={false} /> Non-vegetarian
        </span>
      </div>

      <nav aria-label="Menu sections" className="mt-8 flex flex-wrap gap-2">
        {menu.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
          >
            {section.title}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-14">
        {menu.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <div className="border-b-2 border-foreground pb-3">
              <h2 className="text-3xl font-black sm:text-4xl">{section.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{section.note}</p>
            </div>
            <ul className="divide-y divide-border">
              {section.items.map((item) => (
                <li
                  key={item.name}
                  className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 py-4"
                >
                  <VegMark veg={item.veg} className="mt-1.5" />
                  <div className="min-w-0">
                    <p className="font-semibold">
                      {item.name}
                      {item.popular ? (
                        <span className="ml-2 inline-block rounded-full bg-accent px-2 py-0.5 align-middle text-[0.65rem] font-bold uppercase tracking-wider text-accent-foreground">
                          Popular
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <p className="font-display text-lg font-bold text-primary">₹{item.price}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-16 rounded-3xl bg-ink p-6 text-ink-foreground sm:p-8">
        <h2 className="text-3xl font-black">Want it packed?</h2>
        <p className="mt-2 text-ink-muted">Call ahead and we will have your order ready to pick up.</p>
        <Button asChild size="xl" className="mt-5">
          <a href={cafe.phoneHref}>
            <Phone />
            Call {cafe.phoneDisplay}
          </a>
        </Button>
      </div>
    </div>
  );
}
