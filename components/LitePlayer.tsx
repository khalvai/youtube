"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { thumbnail } from "@/data/videos";
import { parseStartSeconds } from "@/lib/youtube";

// Shows only a thumbnail until the viewer clicks play. Then it loads the
// privacy-enhanced player from youtube-nocookie.com, so watching here
// doesn't feed the viewer's YouTube recommendations.
export function LitePlayer({
  id,
  title,
  showThumbnail = true,
}: {
  id: string;
  title: string;
  showThumbnail?: boolean; // false: plain dark screen, nothing loads until play
}) {
  const [playing, setPlaying] = useState(false);
  const [start, setStart] = useState<number | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Next.js doesn't unmount a page when you navigate away: it hides it
  // (display: none) so going back is instant. A hidden iframe keeps playing.
  //
  // Sending YouTube a "pause" message isn't enough: if you leave before the
  // player has finished loading, the message is lost, and autoplay starts the
  // video later in the background (a "zombie" player). So instead we unload
  // the player completely when hidden, which stops it at any loading stage,
  // and go back to the thumbnail for when the page is shown again.
  useLayoutEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    return () => {
      iframe.src = "about:blank"; // stops audio/video immediately
      setPlaying(false); // shows the thumbnail again when you come back
    };
  }, [playing]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
      {playing ? (
        <iframe
          ref={iframeRef}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&enablejsapi=1${start ? `&start=${start}` : ""}`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          onClick={() => {
            // Links pasted with a timestamp arrive as /v/ID?t=42
            setStart(parseStartSeconds(new URLSearchParams(location.search).get("t")));
            setPlaying(true);
          }}
          aria-label={`Play ${title}`}
          className="group absolute inset-0"
        >
          {showThumbnail && (
            <Image
              src={thumbnail(id)}
              alt=""
              fill
              priority
              sizes="(min-width: 1280px) 1248px, 100vw"
              className="object-cover"
            />
          )}
          <span className="absolute left-1/2 top-1/2 flex h-14 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-border bg-background/70 backdrop-blur-sm transition-all group-hover:scale-105 group-hover:bg-background/90">
            <svg viewBox="0 0 24 24" className="h-7 w-7 fill-foreground" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
