import * as prod from "react/jsx-runtime";

import { unified } from "unified";
import remarkRehype from "remark-rehype";
import remarkParse from "remark-parse";
import remarkHeadingId from "remark-heading-id";
import remarkDirective from "remark-directive";
import rehypeReact from "rehype-react";
import rehypeRaw from "rehype-raw";
import rehypePrismAll from "rehype-prism-plus";

import { myNotePlugin } from "#src/_plugins/my-note-plugin.ts";
import { remarkGfmFootnote } from "#src/_plugins/footnotes/remark-gfm-footnote.ts";
import { rehypeChapterFootnotes } from "#src/_plugins/footnotes/rehype-chapter-footnotes.ts";
import {
  ChapterFootnoteNode,
  ChapterFootnotesNode,
  FootnoteRefNode,
} from "#src/_plugins/footnotes/_components/index.tsx";

export const bodyParser = unified()
  .use(remarkParse)
  .use(remarkGfmFootnote)
  .use(remarkDirective)
  .use(myNotePlugin)
  .use(remarkHeadingId)
  .use(remarkRehype, {
    allowDangerousHtml: true,
    footnoteLabel: "脚注",
    footnoteBackLabel: (referenceIndex: number, rereferenceIndex: number) =>
      rereferenceIndex > 1
        ? `本文の脚注 ${referenceIndex + 1} (${rereferenceIndex}) に戻る`
        : `本文の脚注 ${referenceIndex + 1} に戻る`,
  })
  .use(rehypeRaw)
  .use(rehypePrismAll, { ignoreMissing: true, showLineNumbers: true })
  .use(rehypeChapterFootnotes)
  .use(rehypeReact, {
    jsx: prod.jsx,
    jsxs: prod.jsxs,
    Fragment: prod.Fragment,
    passNode: true,
    components: {
      "footnote-ref": FootnoteRefNode,
      "chapter-footnotes": ChapterFootnotesNode,
      "chapter-footnote": ChapterFootnoteNode,
    },
  });
