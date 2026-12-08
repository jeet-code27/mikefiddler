import Link from "next/link"
import type { PostSummary } from "@/lib/server/blog"
import { cn } from "@/lib/utils"

export const fmtPostDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/New_York" }) : ""

/** Blog card. The featured one sits side by side on large screens. */
export function PostCard({ post, featured = false }: { post: PostSummary; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "card-link group flex h-full flex-col overflow-hidden rounded-3xl bg-paper shadow-soft ring-1 ring-ink/5",
        featured && "lg:grid lg:grid-cols-2"
      )}
    >
      <div className={cn("zoom-frame relative aspect-[16/10] overflow-hidden bg-night", featured && "lg:aspect-auto lg:h-full lg:min-h-80")}>
        {post.featuredImage ? (
          // Images come from Cloudinary uploads or any https link, so a plain img keeps this flexible.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt || post.title}
            loading={featured ? "eager" : "lazy"}
            className="zoom-media h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-8">
            <span className="display text-center text-4xl text-white/85">Mike Fiddler</span>
          </div>
        )}
      </div>
      <div className={cn("flex flex-1 flex-col p-6 sm:p-7", featured && "lg:justify-center lg:p-12")}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate">
          {post.tags[0] && <span className="rounded-full bg-teal-tint px-3 py-1 font-semibold text-teal-deep">{post.tags[0]}</span>}
          <span>{post.readingMinutes} min read</span>
        </p>
        <h2 className={cn("mt-4 font-semibold tracking-tight text-ink", featured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl")}>{post.title}</h2>
        {post.excerpt && <p className={cn("mt-3 leading-relaxed text-slate", featured ? "text-lg" : "line-clamp-3")}>{post.excerpt}</p>}
        <p className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm text-slate">
          <time dateTime={post.publishedAt ?? undefined}>{fmtPostDate(post.publishedAt)}</time>
          <span className="font-semibold text-teal-deep">Read the post</span>
        </p>
      </div>
    </Link>
  )
}
