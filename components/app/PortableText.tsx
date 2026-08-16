"use client";

import Image from "next/image";
import type { ReactNode } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Mark = {
  _type: string;
  _key: string;
  href?: string;
  blank?: boolean;
};

type Span = {
  _type: "span";
  _key: string;
  text: string;
  marks?: string[];
};

type Block = {
  _type: "block";
  _key: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: Span[];
  markDefs?: Mark[];
};

type ImageBlock = {
  _type: "image";
  _key: string;
  asset?: { _id: string; url: string } | null;
  alt?: string;
  caption?: string;
};

type BodyBlock = Block | ImageBlock;

interface PortableTextProps {
  value: BodyBlock[] | null | undefined;
}

// ─── Span renderer ────────────────────────────────────────────────────────────

function renderSpan(span: Span, markDefs: Mark[]): ReactNode {
  let node: ReactNode = span.text;

  // Apply marks inside-out so nesting is correct
  const marks = span.marks ?? [];
  for (const mark of marks) {
    switch (mark) {
      case "strong":
        node = <strong key={mark}>{node}</strong>;
        break;
      case "em":
        node = <em key={mark}>{node}</em>;
        break;
      case "underline":
        node = <u key={mark}>{node}</u>;
        break;
      case "strike-through":
        node = <s key={mark}>{node}</s>;
        break;
      case "code":
        node = (
          <code
            key={mark}
            className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
          >
            {node}
          </code>
        );
        break;
      default: {
        // Annotation (link etc.)
        const def = markDefs.find((d) => d._key === mark);
        if (def?._type === "link" && def.href) {
          node = (
            <a
              key={mark}
              href={def.href}
              target={def.blank ? "_blank" : undefined}
              rel={def.blank ? "noopener noreferrer" : undefined}
              className="font-medium text-blue-600 underline underline-offset-2 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              {node}
            </a>
          );
        }
      }
    }
  }
  return node;
}

// ─── Block renderer ───────────────────────────────────────────────────────────

function renderBlock(block: Block): ReactNode {
  const markDefs = block.markDefs ?? [];
  const children = (block.children ?? []).map((span, i) => (
    <span key={span._key ?? i}>{renderSpan(span, markDefs)}</span>
  ));

  switch (block.style) {
    case "h1":
      return (
        <h1 key={block._key} className="mb-4 mt-8 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          {children}
        </h1>
      );
    case "h2":
      return (
        <h2 key={block._key} className="mb-3 mt-7 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {children}
        </h2>
      );
    case "h3":
      return (
        <h3 key={block._key} className="mb-2 mt-6 text-xl font-bold text-zinc-900 dark:text-zinc-100">
          {children}
        </h3>
      );
    case "h4":
      return (
        <h4 key={block._key} className="mb-2 mt-5 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {children}
        </h4>
      );
    case "blockquote":
      return (
        <blockquote
          key={block._key}
          className="my-5 border-l-4 border-amber-500 pl-5 italic text-zinc-600 dark:text-zinc-400"
        >
          {children}
        </blockquote>
      );
    default:
      return (
        <p key={block._key} className="my-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
          {children}
        </p>
      );
  }
}

// ─── List grouping ────────────────────────────────────────────────────────────

function groupListItems(blocks: BodyBlock[]): ReactNode[] {
  const result: ReactNode[] = [];
  let bulletBuffer: Block[] = [];
  let numberBuffer: Block[] = [];

  function flushBullet() {
    if (bulletBuffer.length === 0) return;
    result.push(
      <ul key={`ul-${bulletBuffer[0]._key}`} className="my-4 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
        {bulletBuffer.map((b) => {
          const markDefs = b.markDefs ?? [];
          return (
            <li key={b._key}>
              {(b.children ?? []).map((s, i) => (
                <span key={s._key ?? i}>{renderSpan(s, markDefs)}</span>
              ))}
            </li>
          );
        })}
      </ul>
    );
    bulletBuffer = [];
  }

  function flushNumber() {
    if (numberBuffer.length === 0) return;
    result.push(
      <ol key={`ol-${numberBuffer[0]._key}`} className="my-4 list-decimal space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
        {numberBuffer.map((b) => {
          const markDefs = b.markDefs ?? [];
          return (
            <li key={b._key}>
              {(b.children ?? []).map((s, i) => (
                <span key={s._key ?? i}>{renderSpan(s, markDefs)}</span>
              ))}
            </li>
          );
        })}
      </ol>
    );
    numberBuffer = [];
  }

  for (const block of blocks) {
    if (block._type === "block" && block.listItem === "bullet") {
      flushNumber();
      bulletBuffer.push(block);
    } else if (block._type === "block" && block.listItem === "number") {
      flushBullet();
      numberBuffer.push(block);
    } else {
      flushBullet();
      flushNumber();

      if (block._type === "block") {
        result.push(renderBlock(block));
      } else if (block._type === "image") {
        const img = block as ImageBlock;
        const url = img.asset?.url;
        if (url) {
          result.push(
            <figure key={img._key} className="my-8">
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src={url}
                  alt={img.alt ?? ""}
                  width={900}
                  height={500}
                  className="w-full object-cover"
                  sizes="(max-width: 768px) 100vw, 800px"
                />
              </div>
              {img.caption && (
                <figcaption className="mt-2 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          );
        }
      }
    }
  }

  flushBullet();
  flushNumber();

  return result;
}

// ─── Main component ───────────────────────────────────────────────────────────

export function PortableText({ value }: PortableTextProps) {
  if (!value || value.length === 0) return null;
  return <div className="max-w-none">{groupListItems(value)}</div>;
}
