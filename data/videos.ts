// Your curated videos live here. To add one: copy an entry, paste the YouTube
// video id (the part after "v=" in the URL), write your note, and save.

export const TOPICS = ["technical", "life", "music"] as const;
export type Topic = (typeof TOPICS)[number];

export type Video = {
  id: string; // YouTube video id, e.g. "dQw4w9WgXcQ"
  title: string;
  channel: string;
  topic: Topic;
  addedAt: string; // "YYYY-MM-DD"
  note?: string; // one line: why you picked it (shown on the card)
  thoughts?: string; // longer thoughts, shown on the video page
};
//https://youtu.be/k5i4sP9q2Lk?si=bY0UMElez63AXzYG

// Placeholder entries — replace them with your own picks.
export const videos: Video[] = [
  {
    id: "k5i4sP9q2Lk",
    title: "Introduction to Context Mapping",
    channel: "Michael Plöd",
    topic: "technical",
    addedAt: "2024-03-17",
    note: "",
    thoughts: "",
  },
];

export function getVideo(id: string) {
  return videos.find((v) => v.id === id);
}

export function getVideos(topic?: Topic) {
  return videos
    .filter((v) => !topic || v.topic === topic)
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt));
}

export function thumbnail(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}
