import type { Plugin } from "unified";
import { gfmFootnote } from "micromark-extension-gfm-footnote";
import {
  gfmFootnoteFromMarkdown,
  gfmFootnoteToMarkdown,
} from "mdast-util-gfm-footnote";

import "remark-stringify";
import "remark-parse";

/**
 * GFM の脚注記法 `[^id]` / `[^id]: ...` を parse できるようにする。
 * 拡張の登録は `.use()` 時点で行い、後段の remark-parse が参照する。
 */
export const remarkGfmFootnote: Plugin<[]> = function () {
  const data = this.data();

  const micromarkExtensions =
    data.micromarkExtensions || (data.micromarkExtensions = []);
  const fromMarkdownExtensions =
    data.fromMarkdownExtensions || (data.fromMarkdownExtensions = []);
  const toMarkdownExtensions =
    data.toMarkdownExtensions || (data.toMarkdownExtensions = []);

  micromarkExtensions.push(gfmFootnote());
  fromMarkdownExtensions.push(gfmFootnoteFromMarkdown());
  toMarkdownExtensions.push(gfmFootnoteToMarkdown());
};
