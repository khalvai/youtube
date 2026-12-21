import Link from "next/link";
import { TOPICS, type Topic } from "@/data/videos";

export function TopicChips({ active }: { active?: Topic }) {
  const chips = [{ label: "All", href: "/", on: !active }].concat(
    TOPICS.map((t) => ({ label: t, href: `/topic/${t}`, on: t === active })),
  );
  return (
    <nav className="flex gap-2 overflow-x-auto pb-2">
      {chips.map((c) => (
        <Link
          key={c.href}
          href={c.href}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize whitespace-nowrap transition-colors ${
            c.on ? "bg-foreground text-background" : "bg-surface text-foreground hover:bg-surface-hover"
          }`}
        >
          {c.label}
        </Link>
      ))}
    </nav>
  );
}
