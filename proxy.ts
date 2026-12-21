import { NextResponse, type NextRequest } from "next/server";
import { parseStartSeconds, parseYouTubeId } from "@/lib/youtube";

// Lets people reach the player by pasting a YouTube link after our domain:
//   mysite.com/https://www.youtube.com/watch?v=ID&t=42s  ->  /v/ID?t=42
//   mysite.com/youtu.be/ID                               ->  /v/ID
//   mysite.com/watch?v=ID       (just swapped the domain) ->  /v/ID
//   mysite.com/shorts/ID                                  ->  /v/ID
// Anything that isn't a YouTube link passes through untouched.

const YOUTUBE_PATHS = ["watch", "shorts", "embed", "live"];

export function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  // "/watch?v=ID" has no host in it: treat it as a youtube.com path.
  const pasted = YOUTUBE_PATHS.includes(firstSegment)
    ? `youtube.com${pathname}${search}`
    : `${pathname.slice(1)}${search}`;

  const id = parseYouTubeId(pasted);
  if (!id) return NextResponse.next();

  const destination = new URL(`/v/${id}`, request.url);
  const start = parseStartSeconds(searchParams.get("t") ?? searchParams.get("start"));
  if (start) destination.searchParams.set("t", String(start));

  return NextResponse.redirect(destination);
}

export const config = {
  // Skip Next internals, the icon, and our own pages (they're never YouTube links).
  matcher: ["/((?!_next/|icon\\.svg|favicon\\.ico|v/|topic/).+)"],
};
