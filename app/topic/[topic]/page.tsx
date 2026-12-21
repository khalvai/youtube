import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TopicChips } from "@/components/TopicChips";
import { VideoGrid } from "@/components/VideoGrid";
import { TOPICS, getVideos, type Topic } from "@/data/videos";

export function generateStaticParams() {
  return TOPICS.map((topic) => ({ topic }));
}

// Same idea as the video page: read `params` inside <Suspense>, not at the top.
export default function TopicPage({ params }: PageProps<"/topic/[topic]">) {
  return (
    <Suspense fallback={<TopicChips />}>
      <TopicContent params={params} />
    </Suspense>
  );
}

async function TopicContent({ params }: { params: PageProps<"/topic/[topic]">["params"] }) {
  const { topic } = await params;
  if (!TOPICS.includes(topic as Topic)) notFound();

  return (
    <>
      <TopicChips active={topic as Topic} />
      <VideoGrid videos={getVideos(topic as Topic)} />
    </>
  );
}
