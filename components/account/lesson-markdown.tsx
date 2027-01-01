import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

const detailsPattern =
  /<details><summary>([^<]+)<\/summary>\s*([\s\S]*?)\s*<\/details>/g;
const hebrewBlockPattern =
  /<p dir="rtl" lang="he">([\s\S]*?)<\/p>|<div dir="rtl" lang="he">([\s\S]*?)<\/div>/g;

function prepareHebrewBlock(markdown: string) {
  return markdown
    .trim()
    .replace(/^<p>|<\/p>$/g, "")
    .replace(/<\/p>\s*<p>/g, "\n\n")
    .replace(/<strong>([\s\S]*?)<\/strong>/g, "**$1**");
}

function prepareMarkdown(markdown: string, assetBasePath?: string) {
  return markdown
    .replace(/<!--[^]*?-->/g, "")
    .replace(/\]\(assets\/([0-9]{2}-(?:v45-[a-z]+|[a-z-]+)\.svg)\)/g, (_, fileName: string) =>
      assetBasePath
        ? `](${assetBasePath}/${fileName})`
        : `](assets/${fileName})`,
    )
    .replace(
      /\\\[([\s\S]*?)\\\]/g,
      (_, expression: string) => `$$${expression}$$`,
    )
    .replace(
      /\\\(([\s\S]*?)\\\)/g,
      (_, expression: string) => `$${expression}$`,
    );
}

function MarkdownContent({
  markdown,
  assetBasePath,
}: {
  markdown: string;
  assetBasePath?: string;
}) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeKatex]}
    >
      {prepareMarkdown(markdown, assetBasePath)}
    </ReactMarkdown>
  );
}

function MarkdownBlock({
  markdown,
  assetBasePath,
}: {
  markdown: string;
  assetBasePath?: string;
}) {
  const blocks: React.ReactNode[] = [];
  let position = 0;

  for (const match of markdown.matchAll(hebrewBlockPattern)) {
    const index = match.index ?? 0;
    if (index > position) {
      blocks.push(
        <MarkdownContent
          key={`text-${index}`}
          markdown={markdown.slice(position, index)}
          assetBasePath={assetBasePath}
        />,
      );
    }
    blocks.push(
      <div dir="rtl" lang="he" key={`hebrew-${index}`}>
        <MarkdownContent
          markdown={prepareHebrewBlock(match[1] ?? match[2])}
          assetBasePath={assetBasePath}
        />
      </div>,
    );
    position = index + match[0].length;
  }

  if (position < markdown.length) {
    blocks.push(
      <MarkdownContent
        key="text-end"
        markdown={markdown.slice(position)}
        assetBasePath={assetBasePath}
      />,
    );
  }

  return <>{blocks}</>;
}

export function LessonMarkdown({
  markdown,
  assetBasePath,
}: {
  markdown: string;
  assetBasePath?: string;
}) {
  const blocks: React.ReactNode[] = [];
  let position = 0;

  for (const match of markdown.matchAll(detailsPattern)) {
    const index = match.index ?? 0;
    if (index > position) {
      blocks.push(
        <MarkdownBlock
          key={`body-${index}`}
          markdown={markdown.slice(position, index)}
          assetBasePath={assetBasePath}
        />,
      );
    }
    blocks.push(
      <details className="lesson-reveal" key={`details-${index}`}>
        <summary>{match[1]}</summary>
        <div className="lesson-reveal__body">
          <MarkdownBlock markdown={match[2]} assetBasePath={assetBasePath} />
        </div>
      </details>,
    );
    position = index + match[0].length;
  }

  if (position < markdown.length) {
    blocks.push(
      <MarkdownBlock
        key="body-end"
        markdown={markdown.slice(position)}
        assetBasePath={assetBasePath}
      />,
    );
  }

  return <div className="lesson-prose">{blocks}</div>;
}
