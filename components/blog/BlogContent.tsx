'use client';
import { useRef, useState } from 'react';
import type { Root } from 'hast';
import ReactMarkdown, { type ExtraProps } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';
import InlineBlogAd from '@/components/blog/InlineBlogAd';

function CopyButton({ codeRef }: { codeRef: React.RefObject<HTMLPreElement | null> }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    const text = codeRef.current?.querySelector('code')?.innerText ?? '';
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <button className="code-copy-btn" onClick={copy} aria-label="Copy code">
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

function CodeBlock({ children, ...props }: React.HTMLAttributes<HTMLPreElement> & ExtraProps) {
  const ref = useRef<HTMLPreElement>(null);
  delete props.node;

  return (
    <div className="code-block-wrapper">
      <CopyButton codeRef={ref} />
      <pre ref={ref} {...props}>
        {children}
      </pre>
    </div>
  );
}

function rehypeInlineBlogAd() {
  return (tree: Root) => {
    const blocks = tree.children.filter((node) => node.type === 'element');
    if (blocks.length === 0) return;

    const nextBlock = blocks[Math.ceil(blocks.length / 2)];
    const index = nextBlock ? tree.children.indexOf(nextBlock) : tree.children.length;
    tree.children.splice(index, 0, {
      type: 'element',
      tagName: 'div',
      properties: { dataBlogInlineAd: true },
      children: [],
    });
  };
}

export default function BlogContent({ content }: { content: string }) {
  return (
    <div className="blog-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeInlineBlogAd]}
        components={{
          pre: CodeBlock,
          div: ({ node, ...props }) =>
            node?.properties.dataBlogInlineAd ? <InlineBlogAd index={0} /> : <div {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
