import { VideoCard } from "@/components/VideoCard";
import type { Video } from "@/data/videos";

export function VideoGrid({ videos }: { videos: Video[] }) {
  if (videos.length === 0) {
    return <p className="text-muted">Nothing here yet.</p>;
  }
  return (
    <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((v) => (
        <VideoCard key={v.id} video={v} />
      ))}
    </div>
  );
}
