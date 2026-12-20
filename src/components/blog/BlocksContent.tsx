import type { ReactNode } from "react";
import Image from "next/image";
import type {
  BlockInlineNode,
  BlockListItem,
  BlockNode,
} from "@/types/strapi";

function isSafeUrl(url: string): boolean {
  return /^(https?:|mailto:|tel:|\/|#)/i.test(url);
}

function renderInline(nodes: BlockInlineNode[] | undefined): ReactNode {
  return (nodes ?? []).map((node, index) => {
    if (node.type === "link") {
      return isSafeUrl(node.url) ? (
        <a
          key={index}
          href={node.url}
          className="text-brand-700 underline"
          {...(/^https?:/i.test(node.url)
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {renderInline(node.children)}
        </a>
      ) : (
        <span key={index}>{renderInline(node.children)}</span>
      );
    }

    let content: ReactNode = node.text;
    if (node.code) content = <code>{content}</code>;
    if (node.bold) content = <strong>{content}</strong>;
    if (node.italic) content = <em>{content}</em>;
    if (node.underline) content = <u>{content}</u>;
    if (node.strikethrough) content = <s>{content}</s>;
    return <span key={index}>{content}</span>;
  });
}

function renderListItem(item: BlockListItem | BlockNode, key: number): ReactNode {
  if (item.type !== "list-item") return renderBlock(item, key);

  const inline: BlockInlineNode[] = [];
  const nested: BlockNode[] = [];
  for (const child of item.children) {
    if (child.type === "text" || child.type === "link") inline.push(child);
    else nested.push(child);
  }

  return (
    <li key={key}>
      {renderInline(inline)}
      {nested.map((block, i) => renderBlock(block, i))}
    </li>
  );
}

function plainText(nodes: BlockInlineNode[] | undefined): string {
  return (nodes ?? [])
    .map((node) => (node.type === "link" ? plainText(node.children) : node.text))
    .join("");
}

export type ArticleHeading = { id: string; text: string };

/**
 * Anchor ids for the body's h2 headings, keyed by block index, for the
 * "In this guide" list. Duplicated titles get -2, -3….
 */
export function articleHeadings(blocks?: BlockNode[] | null): Map<number, ArticleHeading> {
  const result = new Map<number, ArticleHeading>();
  const seen = new Map<string, number>();
  (blocks ?? []).forEach((block, index) => {
    if (block.type !== "heading" || block.level !== 2) return;
    const text = plainText(block.children).trim();
    if (!text) return;
    const base =
      "section-" +
      (text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || String(index));
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    result.set(index, { id: count > 1 ? `${base}-${count}` : base, text });
  });
  return result;
}

function renderBlock(block: BlockNode, key: number, id?: string): ReactNode {
  switch (block.type) {
    case "paragraph":
      return <p key={key}>{renderInline(block.children)}</p>;
    case "heading": {
      const Tag = `h${Math.min(Math.max(block.level, 1), 6)}` as
        | "h1"
        | "h2"
        | "h3"
        | "h4"
        | "h5"
        | "h6";
      return (
        <Tag key={key} id={id} className={id ? "scroll-mt-24" : undefined}>
          {renderInline(block.children)}
        </Tag>
      );
    }
    case "quote":
      return <blockquote key={key}>{renderInline(block.children)}</blockquote>;
    case "code":
      return (
        <pre key={key}>
          <code>{renderInline(block.children)}</code>
        </pre>
      );
    case "list": {
      const Tag = block.format === "ordered" ? "ol" : "ul";
      return (
        <Tag key={key}>
          {block.children.map((item, i) => renderListItem(item, i))}
        </Tag>
      );
    }
    case "image":
      return block.image?.url ? (
        <Image
          key={key}
          src={block.image.url}
          alt={block.image.alternativeText ?? ""}
          width={block.image.width ?? 1200}
          height={block.image.height ?? 800}
          className="h-auto w-full rounded-lg"
        />
      ) : null;
    default:
      return null;
  }
}

/** Renders Strapi "blocks" rich text (article body). */
export default function BlocksContent({ blocks }: { blocks?: BlockNode[] | null }) {
  if (!Array.isArray(blocks) || blocks.length === 0) return null;
  const headings = articleHeadings(blocks);
  return <>{blocks.map((block, index) => renderBlock(block, index, headings.get(index)?.id))}</>;
}
