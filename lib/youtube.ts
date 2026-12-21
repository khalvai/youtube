// Pure helpers for YouTube ids and links. No Next.js / server code here,
// so this file is safe to import anywhere (server, proxy, client components).

/** A YouTube video id is always exactly 11 chars of A-Z a-z 0-9 _ - */
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

/** youtube.com, www./m./music.youtube.com, youtube-nocookie.com, youtu.be — and nothing else. */
const YOUTUBE_HOST = /(^|\.)(youtube\.com|youtube-nocookie\.com|youtu\.be)$/i;

/** Path prefixes on youtube.com where the id is the next segment: /shorts/ID, /embed/ID ... */
const ID_IN_PATH = ["shorts", "embed", "live", "v", "e"];

export function isYouTubeId(value: string): boolean {
  return VIDEO_ID.test(value);
}

/**
 * Turns anything a person might paste into a YouTube video id, or null.
 *
 *   "jNQXAC9IVRw"                                   -> "jNQXAC9IVRw"
 *   "https://www.youtube.com/watch?v=jNQXAC9IVRw"   -> "jNQXAC9IVRw"
 *   "youtube.com/watch?v=jNQXAC9IVRw&t=42s"         -> "jNQXAC9IVRw"
 *   "https:/youtu.be/jNQXAC9IVRw"  (one slash)      -> "jNQXAC9IVRw"
 *   "youtube.com/shorts/jNQXAC9IVRw"                -> "jNQXAC9IVRw"
 *   "https://evil.com/watch?v=jNQXAC9IVRw"          -> null
 */
export function parseYouTubeId(input: string): string | null {
  let value = input.trim();
  if (!value) return null;
  try {
    value = decodeURIComponent(value);
  } catch {
    // malformed %-encoding: keep the raw value
  }

  // 1. Just the id.
  if (isYouTubeId(value)) return value;

  // 2. A URL. Normalise "https://x", "https:/x" (browsers/servers sometimes
  //    collapse the double slash), "//x" and bare "x" into "https://x".
  const withoutScheme = value.replace(/^\/+/, "").replace(/^https?:\/*/i, "");
  let url: URL;
  try {
    url = new URL(`https://${withoutScheme}`);
  } catch {
    return null;
  }
  if (!YOUTUBE_HOST.test(url.hostname)) return null;

  const segments = url.pathname.split("/").filter(Boolean);
  let candidate: string | null | undefined;

  if (/(^|\.)youtu\.be$/i.test(url.hostname)) {
    candidate = segments[0]; // youtu.be/ID
  } else if (segments[0] === "watch") {
    candidate = url.searchParams.get("v"); // youtube.com/watch?v=ID
  } else if (ID_IN_PATH.includes(segments[0])) {
    candidate = segments[1]; // youtube.com/shorts/ID, /embed/ID, /live/ID
  }

  return candidate && isYouTubeId(candidate) ? candidate : null;
}

/**
 * YouTube's start time, in seconds, from a `t` / `start` value.
 * Accepts "90", "90s", "1m30s", "1h2m3s". Returns null if missing or invalid.
 */
export function parseStartSeconds(value: string | null | undefined): number | null {
  if (!value) return null;
  if (/^\d+$/.test(value)) return Number(value) || null;

  const match = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  if (!match || match[0] === "") return null;
  const [, h = "0", m = "0", s = "0"] = match;
  return Number(h) * 3600 + Number(m) * 60 + Number(s) || null;
}
