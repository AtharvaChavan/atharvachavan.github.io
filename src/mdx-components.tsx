import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-14 font-display text-[1.75rem] leading-tight tracking-[-0.01em]" {...props} />,
  p: (props) => <p className="mt-5 text-ink-2" {...props} />,
  ul: (props) => <ul className="mt-5 list-[square] space-y-2 pl-5 text-ink-2 marker:text-line-strong" {...props} />,
  ol: (props) => <ol className="mt-5 list-decimal space-y-2 pl-5 text-ink-2" {...props} />,
  a: (props) => <a className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
