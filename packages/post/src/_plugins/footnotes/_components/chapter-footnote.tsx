import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  type FC,
  type ReactElement,
  type ReactNode,
} from "react";

import { styled } from "@repo/style/styled";

type Props = {
  id: string;
  footnoteRefId: string;
  footnoteNumber: number;
  reuseCount: number;
  children: ReactNode;
};

const Item = styled("li")`
  margin-block: 0.1rem;
  padding-inline-start: 0.2rem;

  & :where(p) {
    margin: 0;
  }
`;

const BackrefLink = styled("a")`
  margin-inline-start: 0.25em;
  font-size: 0.8rem;
  opacity: 0.8;
  text-decoration: none;
`;

/**
 * 章末の脚注1件。本文へ戻るリンクはここで足す。
 */
export const ChapterFootnote: FC<Props> = ({
  id,
  footnoteRefId,
  footnoteNumber,
  reuseCount,
  children,
}) => {
  const backrefNodes = Array.from({ length: reuseCount }).map((_, _index) => {
    const index = _index + 1;
    const refId = footnoteRefId;

    type Info = { href: string; ariaLabel: string };
    const info: Info = (() => {
      if (index === 1) {
        const ariaLabel = `本文の脚注 ${footnoteNumber} に戻る`;
        return { href: `#${refId}`, ariaLabel };
      }
      const ariaLabel = `本文の脚注 ${footnoteNumber} (${index}) に戻る`;
      return { href: `#${refId}-${index}`, ariaLabel };
    })();

    return (
      <Fragment key={index}>
        &ensp;
        <BackrefLink href={info.href} aria-label={info.ariaLabel}>
          ↩{reuseCount >= 2 ? <sup>{index}</sup> : null}
        </BackrefLink>
      </Fragment>
    );
  });

  return <Item id={id}>{insertBackrefs(children, { backrefNodes })}</Item>;
};

const insertBackrefs = (
  children: ReactNode,
  { backrefNodes }: { backrefNodes: ReactNode[] },
) => {
  if (backrefNodes.length === 0) return children;

  const items = Children.toArray(children);
  const lastParagraph = findLastSmart(items, isParagraph);
  if (!lastParagraph.found) return [...items, backrefNodes];

  const { index, item } = lastParagraph;
  items[index] = insertBeforeEnd(item, { suffix: backrefNodes });
  return items;
};

//#region ヘルパー関数など

const insertBeforeEnd = (
  node: ReactElement<{ children?: ReactNode }>,
  { suffix }: { suffix: ReactNode },
) => {
  return cloneElement(node, undefined, node.props.children, suffix);
};

const findLastSmart = <T, S extends T>(
  items: readonly T[],
  predicate: (item: T) => item is S,
): { found: true; index: number; item: S } | { found: false } => {
  for (let index = items.length - 1; index >= 0; index -= 1) {
    const item = items[index];
    if (item === undefined) continue;
    if (predicate(item)) return { found: true, index, item };
  }

  return { found: false };
};

const isParagraph = (
  node: ReactNode,
): node is ReactElement<{ children?: ReactNode }> => {
  return isValidElement<{ children?: ReactNode }>(node) && node.type === "p";
};
