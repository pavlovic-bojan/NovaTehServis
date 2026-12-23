import Link from "next/link";
import { clusterLabels, formatDatum, type BlogPost } from "@/lib/blog";

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/saveti/${post.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        {post.cluster && (
          <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-semibold text-primary">
            {clusterLabels[post.cluster] || post.cluster}
          </span>
        )}
        <span>{post.readingMinutes} min</span>
      </div>
      <h3 className="mt-3 text-lg font-bold tracking-tight group-hover:text-primary">{post.title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{post.description}</p>
      <span className="mt-4 text-xs text-muted-foreground">{formatDatum(post.publishedAt)}</span>
    </Link>
  );
}
