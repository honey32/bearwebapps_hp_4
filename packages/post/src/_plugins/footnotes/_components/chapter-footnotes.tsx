import type { FC, ReactNode } from "react";

import { styled } from "@repo/style/styled";

type Props = {
  children: ReactNode;
};

const Root = styled("aside")`
  margin-block: 1.75rem 2.25rem;
  margin-inline: var(--margin-h);
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  line-height: 1.7;
`;

/**
 * レベル2のセクションの末尾に置かれるので、見出しは常にレベル3でよい。
 */
const Label = styled("h3")`
  margin: 0 0 0.4rem;
  color: var(--color-text-accent);
  font-size: 0.8rem;
  font-weight: 400;
  letter-spacing: 0.08em;
`;

const List = styled("ol")`
  margin-block: 0;
  margin-inline: 1.4rem 0;
`;

/**
 * 章末の脚注一覧。見出しとリストの枠だけを持つ。
 */
export const ChapterFootnotes: FC<Props> = ({ children }) => {
  return (
    <Root>
      <Label>脚注</Label>
      <List>{children}</List>
    </Root>
  );
};
