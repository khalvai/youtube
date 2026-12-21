import { TopicChips } from "@/components/TopicChips";
import { VideoGrid } from "@/components/VideoGrid";
import { getVideos } from "@/data/videos";

export default function Home() {
  return (
    <>
      <TopicChips />
      <VideoGrid videos={getVideos()} />
    </>
  );
}
