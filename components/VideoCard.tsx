import Image from "next/image";
import Link from "next/link";
import { thumbnail, type Video } from "@/data/videos";

export function VideoCard({ video }: { video: Video }) {
  return (
    <Link href={`/v/${video.id}`} className="group flex flex-col gap-3">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-surface">
        <Image
          src={thumbnail(video.id)}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div>
        <h2 className="line-clamp-2 font-serif text-lg leading-snug decoration-border underline-offset-4 group-hover:underline">
          {video.title}
        </h2>
        <p className="mt-1 text-sm text-muted">
          {video.channel} · {video.topic}
        </p>
        <p className="mt-2 text-sm text-foreground/85">{video.note? `"${video.note}"` : ""}</p>
      </div>
    </Link>
  );
}
