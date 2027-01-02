import type { FC, ReactNode } from "react";

import { styled } from "@repo/style/styled";

type Props = {
  href: string;
  id: string;
  tooltipId: string;
  number: string;
  children: ReactNode;
};

const RefLink = styled("a")`
  padding-inline: 0.1em;
  font-size: 0.85em;
  text-decoration: none;
  interest-delay-start: 0.12s;
  interest-delay-end: 0.1s;
`;

const Popover = styled("span")`
  box-sizing: border-box;
  inset: auto;
  margin: 0;
  margin-block-start: 8px;
  position-area: block-end;
  position-try-fallbacks: flip-block, flip-inline;
  width: max-content;
  max-width: min(24rem, calc(100vw - 16px));
  max-height: min(16rem, calc(100vh - 16px));
  overflow: auto;
  padding: 10px 12px 12px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-bg-card);
  color: var(--color-text);
  box-shadow: 0 8px 24px oklch(from black 0.2 0 h / 0.28);
  font-size: 0.85rem;
  line-height: 1.6;

  & :where(p) {
    margin: 0;
  }
  & :where(p + p) {
    margin-block-start: 0.6rem;
  }
  & :where(a) {
    color: var(--color-text-link);
  }
`;

/**
 * 本文中の脚注番号。番号表示、ジャンプ先、ホバー用の説明はここで組み立てる。
 */
export const FootnoteRef: FC<Props> = ({
  href,
  id,
  tooltipId,
  number,
  children,
}) => {
  return (
    <>
      <sup>
        <RefLink
          href={href}
          id={id}
          aria-describedby={tooltipId}
          // @ts-expect-error React の型に interestFor がまだ無い
          interestFor={tooltipId}
        >
          [{number}]
        </RefLink>
      </sup>
      <Popover
        id={tooltipId}
        popover="hint"
        role="tooltip"
      >
        {children}
      </Popover>
    </>
  );
};
