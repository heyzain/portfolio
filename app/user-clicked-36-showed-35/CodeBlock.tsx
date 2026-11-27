import Prism from "prismjs";
import "prismjs/components/prism-jsx";
import { CopyButton } from "./ArticleActions";
import styles from "./article.module.css";

export function CodeBlock({ label, code }: { label: string; code: string }) {
  const html = Prism.highlight(code, Prism.languages.jsx, "jsx");

  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-ink/15 bg-[#1A1814] text-paper shadow-xl">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-paper/10 bg-black/20 px-4 py-2.5 font-mono text-xs text-paper/85">
        {label}
        <CopyButton text={code} />
      </figcaption>
      <pre tabIndex={0} aria-label={label} className={`${styles.code} overflow-x-auto p-4 font-mono text-[0.8125rem] leading-relaxed focus-visible:outline-2 focus-visible:-outline-offset-2 sm:p-5 sm:text-sm`}>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </figure>
  );
}
