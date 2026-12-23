import { blogMdxComponents } from "@/components/blog/mdxComponents";
import type { MDXComponents } from "mdx/types";
import BeforeAfter from "./BeforeAfter";
import ChatDraft from "./ChatDraft";
import Shot from "./Shot";
import ShotPair from "./ShotPair";

/**
 * Project pages use a two-column grid on larger screens: headings on the left,
 * text on the right. Shot, ShotPair, BeforeAfter and ChatDraft span both columns.
 */
export const projectMdxComponents: MDXComponents = {
  ...blogMdxComponents,
  p: ({ children }) => (
    <p className="mb-5 max-w-[680px] text-[17px] leading-[1.7] text-myblack md:col-start-2 md:text-[19px] dark:text-white/90">
      {children}
    </p>
  ),
  h2: ({ id, children }) => (
    <h2
      id={id}
      className="mt-10 mb-3.5 scroll-mt-24 text-[28px] font-black leading-[1.2] text-myblack md:col-start-1 md:mt-14 md:text-[32px] dark:text-white md:[&+*]:mt-14"
    >
      {children}
    </h2>
  ),
  h3: ({ id, children }) => (
    <h3 id={id} className="mt-4 mb-2 scroll-mt-24 text-xl font-bold text-myblack md:col-start-2 dark:text-white">
      {children}
    </h3>
  ),
  ul: ({ children }) => <ul className="mb-5 max-w-[680px] md:col-start-2">{children}</ul>,
  ol: ({ children }) => (
    <ol className="mb-5 max-w-[680px] list-decimal pl-6 marker:font-bold marker:text-mygreen-ink md:col-start-2 dark:marker:text-myred-ink [&>li]:list-item [&>li>span:first-child]:hidden">
      {children}
    </ol>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-mygreen-ink underline underline-offset-4 dark:text-myred-ink"
    >
      {children}
    </a>
  ),
  Shot,
  ShotPair,
  BeforeAfter,
  ChatDraft,
};
