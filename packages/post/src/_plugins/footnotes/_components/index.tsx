import type { FC, ReactNode } from "react";

import type { Element } from "hast";

import { FootnoteRef } from "#src/_plugins/footnotes/_components/footnote-ref.tsx";
import { ChapterFootnotes } from "#src/_plugins/footnotes/_components/chapter-footnotes.tsx";
import { ChapterFootnote } from "#src/_plugins/footnotes/_components/chapter-footnote.tsx";

type HastProps = {
  node?: Element;
  children?: ReactNode;
};

/**
 * プラグインが置いた footnote-ref ノードを、表示用コンポーネントへ渡す。
 */
export const FootnoteRefNode: FC<HastProps> = ({ node, children }) => {
  const href = getStringProp(node, "href");
  const id = getStringProp(node, "id");
  const tooltipId = getStringProp(node, "tooltipId");
  const number = getStringProp(node, "footnoteNumber");

  if (!href) return null;
  if (!id) return null;
  if (!tooltipId) return null;
  if (!number) return null;

  return (
    <FootnoteRef href={href} id={id} tooltipId={tooltipId} number={number}>
      {children}
    </FootnoteRef>
  );
};

/**
 * プラグインが置いた chapter-footnotes ノードを、表示用コンポーネントへ渡す。
 */
export const ChapterFootnotesNode: FC<HastProps> = ({ children }) => {
  return <ChapterFootnotes>{children}</ChapterFootnotes>;
};

/**
 * プラグインが置いた chapter-footnote ノードを、表示用コンポーネントへ渡す。
 */
export const ChapterFootnoteNode: FC<HastProps> = ({ node, children }) => {
  const id = getStringProp(node, "id");
  const footnoteRefId = getStringProp(node, "footnoteRefId");
  const footnoteNumber = getPositiveIntProp(node, "footnoteNumber");
  const reuseCount = getPositiveIntProp(node, "reuseCount");

  if (!id) return null;
  if (!footnoteRefId) return null;
  if (!footnoteNumber) return null;
  if (!reuseCount) return null;

  return (
    <ChapterFootnote
      id={id}
      footnoteRefId={footnoteRefId}
      footnoteNumber={footnoteNumber}
      reuseCount={reuseCount}
    >
      {children}
    </ChapterFootnote>
  );
};

//#region ヘルパー関数

const getStringProp = (
  node: Element | undefined,
  key: string,
): string | undefined => {
  const value = node?.properties[key];
  if (typeof value === "string" && value !== "") return value;
  if (typeof value === "number") return String(value);
  return undefined;
};

const getPositiveIntProp = (
  node: Element | undefined,
  key: string,
): number | undefined => {
  const value = node?.properties[key];
  const parsed =
    typeof value === "number"
      ? value
      : typeof value === "string" && value !== ""
        ? Number.parseInt(value)
        : undefined;
  if (parsed === undefined) return undefined;

  if (!Number.isSafeInteger(parsed)) return undefined;
  if (parsed < 1) return undefined;

  return parsed;
};
