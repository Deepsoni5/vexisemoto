import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { sanityFetch } from "@/sanity/lib/live";
import { BLOG_BY_SLUG_QUERY } from "@/lib/sanity/queries/blogs";
import { PortableText } from "@/components/app/PortableText";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { data: blog } = await sanityFetch({
    query: BLOG_BY_SLUG_QUERY,
    params: { slug },
  });
  if (!blog) return { title: "Blog Not Found" };
  return {
    title: blog.title ?? "Blog",
    description: blog.excerpt ?? undefined,
    openGraph: {
      images: blog.coverImage?.asset?.url
        ? [{ url: blog.coverImage.asset.url }]
        : [],
    },
  };
}

function readingTime(body: unknown[]): number {
  // Average 200 words per minute; count text nodes
  let words = 0;
  for (const block of body) {
    const b = block as { _type?: string; children?: { text?: string }[] };
    if (b._type === "block" && b.children) {
      for (const span of b.children) {
        words += (span.text ?? "").split(/\s+/).filter(Boolean).length;
      }
    }
  }
  return Math.max(1, Math.ceil(words / 200));
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const { data: blog } = await sanityFetch({
    query: BLOG_BY_SLUG_QUERY,
    params: { slug },
  });

  if (!blog) notFound();

  const publishDate = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  const mins = blog.body ? readingTime(blog.body) : 1;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Back link */}
      <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" />
          All Posts
        </Link>
      </div>

      <article className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        {/* Cover image */}
        {blog.coverImage?.asset?.url && (
          <div className="mb-8 overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={blog.coverImage.asset.url}
              alt={blog.coverImage.alt ?? blog.title ?? "Blog cover"}
              width={900}
              height={500}
              className="w-full object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
        )}

        {/* Meta */}
        <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
          {publishDate && (
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {publishDate}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {mins} min read
          </span>
        </div>

        {/* Title */}
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
          {blog.title}
        </h1>

        {/* Excerpt */}
        {blog.excerpt && (
          <p className="mb-8 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800 pb-8">
            {blog.excerpt}
          </p>
        )}

        {/* Body */}
        {blog.body && (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          <PortableText value={blog.body as any} />
        )}
      </article>
    </div>
  );
}
