'use client';
import { useEffect, useRef, useState } from 'react';
import type { Root } from 'hast';
import ReactMarkdown, { type ExtraProps } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github.css';
import { headingId } from '@/lib/headings';
import InlineBlogAd from '@/components/blog/InlineBlogAd';

function CopyButton({ codeRef }: { codeRef: React.RefObject<HTMLPreElement | null> }) {
  const [label, setLabel] = useState('Copy');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copy() {
    const text = codeRef.current?.querySelector('code')?.innerText ?? '';
    if (timer.current) clearTimeout(timer.current);
    try { await navigator.clipboard.writeText(text); setLabel('Copied!'); }
    catch { setLabel('Select code to copy'); }
    timer.current = setTimeout(() => setLabel('Copy'), 3000);
  }

  return (
    <button className="code-copy-btn" onClick={copy} aria-label="Copy code">
      <span role="status">{label}</span>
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
          h2: ({node, children, ...props}) => {
            const text = node?.children.map(child => 'value' in child ? child.value : child.type === 'element' ? child.children.map(c => 'value' in c ? c.value : '').join('') : '').join('') ?? '';
            return <h2 id={headingId(text)} {...props}>{children}</h2>;
          },
          div: ({ node, ...props }) =>
            node?.properties.dataBlogInlineAd ? <InlineBlogAd index={0} /> : <div {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
