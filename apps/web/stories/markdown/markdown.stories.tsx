import preview from "#.storybook/preview";

import { MarkdownBody } from "./markdown-body";

/**
 * 記事ページと同じ条件で Markdown のパース結果を確認する。
 * 各 story は fixtures の Markdown を入力にする。
 */
const meta = preview.meta({
  title: "Markdown/Parse and Display",
  component: MarkdownBody,
  tags: ["autodocs"],
  args: {
    markdown: (await import("./fixtures/kitchen-sink.md")).default,
  },
  argTypes: {
    markdown: {
      control: "text",
      description: "表示する Markdown 本文。記事の `content` と同じ入力です。",
    },
  },
});

/**
 * 記事本文で使う記法を一通り含む総合ケース。
 * 長い見出しの折り返し、行末スペース2つの改行、Note、引用、リスト、diff コードが同時に出る。
 */
export const KitchenSink = meta.story({
  args: {
    markdown: (await import("./fixtures/kitchen-sink.md")).default,
  },
});

/**
 * 見出しレベルと目次を確認する。
 * レベル2〜4、ID なし見出し、TOC から飛べる見出しを含む。レベル1は使わない。
 */
export const Headings = meta.story({
  args: {
    markdown: (await import("./fixtures/headings.md")).default,
  },
});

/**
 * 番号なし・番号付き・混在リストと、それぞれのネストを確認する。
 */
export const Lists = meta.story({
  args: {
    markdown: (await import("./fixtures/lists.md")).default,
  },
});

/**
 * インラインコード、通常のコードブロック、行ハイライト、diff 表示を確認する。
 * 日本語を含むインラインコードも含む。
 */
export const Code = meta.story({
  args: {
    markdown: (await import("./fixtures/code.md")).default,
  },
});

/**
 * 短い引用、複数段落の引用、引用内の強調・コード・リンクを確認する。
 * 長い URL が引用ブロック内で折り返せるかも見る。
 */
export const Quote = meta.story({
  args: {
    markdown: (await import("./fixtures/quote.md")).default,
  },
});

/**
 * Quote と同じ Markdown を狭い画面幅で表示する。
 * 引用内の長い URL がはみ出さないかを見る。
 */
export const QuoteNarrow = Quote.extend({
  globals: {
    viewport: { value: "mobile1", isRotated: false },
  },
});

/**
 * 脚注を確認する。説明文は記事末尾ではなく、レベル2見出しで区切った章の末尾に出る。
 * 同じ注釈の再参照、節の中の参照、導入部分の注釈も含む。
 */
export const Footnote = meta.story({
  args: {
    markdown: (await import("./fixtures/footnote.md")).default,
  },
});

/**
 * `:::note` 記法を確認する。単一段落と、強調・コードを含む複数段落の Note がある。
 */
export const Note = meta.story({
  args: {
    markdown: (await import("./fixtures/note.md")).default,
  },
});

/**
 * 日本語の約物と折り返しを確認する。
 * 句読点、括弧、連続する感嘆符・疑問符、長い英単語が段落の途中にあるケース。
 */
export const Punctuation = meta.story({
  args: {
    markdown: (await import("./fixtures/punctuation.md")).default,
  },
});

/**
 * Markdown 中の生 HTML を確認する。
 * 段落内の `mark` / `kbd` と、ブロックの `div` を含む。
 */
export const RawHtml = meta.story({
  args: {
    markdown: (await import("./fixtures/raw-html.md")).default,
  },
});

/**
 * 空の Markdown を渡したときの表示を確認する。
 * 見出しがないので目次は出ない。
 */
export const Empty = meta.story({
  args: {
    markdown: (await import("./fixtures/empty.md")).default,
  },
});
