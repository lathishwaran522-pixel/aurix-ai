import React, { useMemo } from 'react';
import katex from 'katex';

interface MathRendererProps {
  math: string;
  block?: boolean;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ math, block = false }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: block,
        throwOnError: false,
      });
    } catch (err) {
      console.warn("KaTeX error rendering:", math, err);
      return `<code class="font-mono text-aurix-sakura">${math}</code>`;
    }
  }, [math, block]);

  return (
    <span
      className={block ? "block my-2 overflow-x-auto py-1 text-center" : "inline-block px-1"}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
