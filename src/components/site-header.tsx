import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cafe } from "@/lib/cafe";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="16" className="fill-primary" />
      <path
        d="M12 42c0-13 9-22 20-22s20 9 20 22c0 3-2 4-4 4H16c-2 0-4-1-4-4z"
        className="fill-primary-foreground"
      />
      <path
        d="M32 20c-1-4 1-7 3-9M24 30c2-4 5-7 8-10M40 30c-2-4-5-7-8-10M32 32V21"
        className="stroke-primary"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

const navLink =
  "rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary";
const navActive = { className: "text-primary" };

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <BrandMark className="size-9 shrink-0" />
          <span className="min-w-0 leading-none">
            <span className="block truncate font-display text-lg font-bold tracking-tight">
              Vaishalee
            </span>
            <span className="block truncate text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-primary">
              Momo Story
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-0.5 sm:gap-1" aria-label="Main">
          <Link to="/menu" className={navLink} activeProps={navActive}>
            Menu
          </Link>
          <Link to="/visit" className={navLink} activeProps={navActive}>
            Visit
          </Link>
          <Button asChild size="sm" className="ml-1 hidden rounded-full sm:inline-flex">
            <a href={cafe.phoneHref}>
              <Phone />
              Call us
            </a>
          </Button>
          <Button asChild size="icon" className="ml-1 rounded-full sm:hidden">
            <a href={cafe.phoneHref} aria-label="Call the cafe">
              <Phone />
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
