import type { MDXComponents } from 'mdx/types';

/** Typography for the MDX case studies (content/case-studies/*.mdx). */
const components: MDXComponents = {
  h2: ({ children }) => <h2 className="case-h2">{children}</h2>,
  h3: ({ children }) => <h3 className="case-h3">{children}</h3>,
  p: ({ children }) => <p className="case-p">{children}</p>,
  ul: ({ children }) => <ul className="case-ul">{children}</ul>,
  ol: ({ children }) => <ol className="case-ol">{children}</ol>,
  strong: ({ children }) => <strong className="case-strong">{children}</strong>,
  code: ({ children }) => <code className="case-code">{children}</code>,
  a: ({ href, children }) => {
    const external = typeof href === 'string' && /^https?:/.test(href);
    return (
      <a
        href={href}
        className="link-sweep case-a"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
