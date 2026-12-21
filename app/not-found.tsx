import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <>
      <section className="flex flex-col items-center gap-4 py-12 text-center">
        <div className="flex aspect-video w-48 items-center justify-center rounded-xl border border-border bg-surface">
          <svg
            viewBox="0 0 24 24"
            className="h-12 w-12 fill-subtle"
            aria-hidden
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <h1 className="font-serif text-3xl">This page isn’t available</h1>
        <p className="max-w-md text-muted">
          The link may be broken, or the video was removed from my picks.
        </p>
        <Link
          href="/"
          className="rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background transition-opacity hover:opacity-90"
        >
          Back to home
        </Link>
      </section>
    </>
  );
}
