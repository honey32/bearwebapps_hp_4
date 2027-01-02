import { unified } from "unified";
import remarkStringify from "remark-stringify";
import remarkParse from "remark-parse";
import remarkHeadingId from "remark-heading-id";
import remarkHeadings from "@vcarl/remark-headings";

import { remarkGfmFootnote } from "#src/_plugins/footnotes/remark-gfm-footnote.ts";

export const tocParser = unified()
  .use(remarkParse)
  .use(remarkGfmFootnote)
  .use(remarkHeadingId)
  .use(remarkStringify)
  .use(remarkHeadings);
