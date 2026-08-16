import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CalendarDays, ArrowRight } from "lucide-react";
import { sanityFetch } from "@/sanity/lib/live";
import { ALL_BLOGS_QUERY } from "@/lib/sanity/queries/blogs";

export const metadata: Metadata = {
  title: "Blog | Vexis E Moto",
  description:
    "Tips, news, and stories about electric scooters, EVs, and sustainable mobility from Vexis E Moto.",
};

export default async function BlogListPage() {
  const { data: blogs } = await sanityFetch({ query: ALL_BLOGS_QUERY });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Page header */}
      <div className="bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Vexis E Moto
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
            Blog
          </h1>
          <p className="mt-3 max-w-xl text-base text-zinc-500 dark:text-zinc-400">
            Stories, tips, and news about electric mobility, EV care, and
            sustainable commuting.
          </p>
        </div>
      </div>

      {/* Blog grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {blogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white py-24 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <p className="text-lg font-semibold text-zinc-500 dark:text-zinc-400">
              No posts yet
            </p>
            <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
              Check back soon — we&apos;re writing!
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Blog card ────────────────────────────────────────────────────────────────

type BlogCardProps = {
  blog: {
    _id: string;
    title: string | null;
    slug: string | null;
    excerpt: string | null;
    publishedAt: string | null;
    coverImage: {
      asset: { _id: string; url: string | null } | null;
      hotspot: { x: number; y: number } | null;
      alt?: string | null;
    } | null;
  };
};

function BlogCard({ blog }: BlogCardProps) {
  const publishDate = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const imageUrl = blog.coverImage?.asset?.url;

  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
    >
      {/* Cover image */}
      <div className="relative h-48 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={blog.coverImage?.alt ?? blog.title ?? "Blog post"}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600" />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {publishDate && (
          <div className="mb-3 flex items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500">
            <CalendarDays className="h-3.5 w-3.5" />
            {publishDate}
          </div>
        )}

        <h2 className="line-clamp-2 text-base font-bold leading-snug text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
          {blog.title}
        </h2>

        {blog.excerpt && (
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
            {blog.excerpt}
          </p>
        )}

        <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
          Read more
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
