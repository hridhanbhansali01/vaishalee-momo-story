import { Link } from "@tanstack/react-router";

import { cafe } from "@/lib/cafe";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">{cafe.name}</p>
          <p className="mt-2 max-w-xs text-sm text-ink-muted">
            Hand-folded momos and Indo-Chinese favourites, cooked fresh for every order.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold uppercase tracking-[0.18em] text-accent">Find us</p>
          <address className="mt-3 not-italic text-ink-muted">
            {cafe.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a href={cafe.phoneHref} className="mt-2 block text-ink-foreground hover:text-accent">
              {cafe.phoneDisplay}
            </a>
          </address>
        </div>
        <div className="text-sm">
          <p className="font-semibold uppercase tracking-[0.18em] text-accent">Explore</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to="/" className="hover:text-accent">
                Home
              </Link>
            </li>
            <li>
              <Link to="/menu" className="hover:text-accent">
                Menu
              </Link>
            </li>
            <li>
              <Link to="/visit" className="hover:text-accent">
                Visit us
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 px-4 py-5 text-center text-xs text-ink-muted">
        © {cafe.name}. All rights reserved.
      </div>
    </footer>
  );
}
