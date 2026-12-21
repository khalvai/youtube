import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LitePlayer } from "@/components/LitePlayer";
import { getVideo, thumbnail, videos } from "@/data/videos";
import { isYouTubeId } from "@/lib/youtube";

// Three cases for /v/<id>:
// 1. One of my picks          -> full page (title, note, topic)
// 2. Any other valid-looking id -> just a private player, nothing else shown
// 3. Invalid id                -> not-found page

export function generateStaticParams() {
  return videos.map((v) => ({ id: v.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/v/[id]">): Promise<Metadata> {
  const { id } = await params;
  const pick = getVideo(id);
  if (pick) {
    return {
      title: pick.title,
      description: pick.note,
      openGraph: { images: [thumbnail(pick.id)] },
    };
  }
  if (!isYouTubeId(id)) return { title: "Not found" };
  // Pasted videos: no title, no preview image, and kept out of search engines.
  return { title: "Watching privately", robots: { index: false, follow: false } };
}

// The page itself doesn't read the URL. It renders a shell that is the same
// for every video, and the part that needs `params` sits inside <Suspense>.
// That lets Next.js prefetch one shell for all /v/* links (instant navigation).
export default function VideoPage({ params }: PageProps<"/v/[id]">) {
  return (
    <article className="mx-auto  w-full">
      <Suspense fallback={<VideoSkeleton />}>
        <VideoDetails params={params} />
      </Suspense>
    </article>
  );
}

async function VideoDetails({
  params,
}: {
  params: PageProps<"/v/[id]">["params"];
}) {
  const { id } = await params;
  const pick = getVideo(id);

  if (!pick) {
    if (!isYouTubeId(id)) notFound();
    // A pasted video: only the player. No title or thumbnail is fetched, so
    // nothing loads from YouTube until the viewer presses play.
    return (
      <>
        <p className="mt-4 text-xs text-subtle">
          Watching here won’t affect your YouTube recommendations.
        </p>
        <LitePlayer id={id} title="YouTube video" showThumbnail={false} />
        <p className="mt-4 text-sm text-muted">
          <Link
            href="/"
            className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
          >
            See what I recommend
          </Link>
        </p>
      </>
    );
  }

  return (
    <>
      <p className="mt-4 text-xs text-subtle">
        Watching here won’t affect your YouTube recommendations.
      </p>
      <LitePlayer id={pick.id} title={pick.title} />
      <h1 className="mt-4 font-serif text-3xl">{pick.title}</h1>
      <p className="mt-1 text-muted">
        {pick.channel} · added {pick.addedAt} ·{" "}
        <Link
          href={`/topic/${pick.topic}`}
          className="capitalize underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
        >
          {pick.topic}
        </Link>
      </p>
      <div className="mt-6 rounded-xl border border-border bg-surface p-5">
        <p className="font-medium">“{pick.note}”</p>
        {pick.thoughts && <p className="mt-3 text-foreground/85">{pick.thoughts}</p>}
      </div>
    </>
  );
}

// Same shape as the real content, so nothing jumps when it arrives.
function VideoSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-video w-full rounded-xl bg-surface" />
      <div className="mt-4 h-9 w-2/3 rounded-md bg-surface" />
      <div className="mt-2 h-5 w-1/3 rounded-md bg-surface" />
      <div className="mt-6 h-24 rounded-xl bg-surface" />
    </div>
  );
}
