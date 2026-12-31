import type { FC, ReactNode } from "react";

import { bodyParser } from "@repo/post/body-parser";
import { Toc } from "@/app/(other)/_post-detail/toc";
import { PostMain } from "@/app/(other)/_post-detail/post-main";
import { PostContent } from "@/app/(other)/_post-detail/post-content";

type ParsedBodyFile = {
  result: ReactNode;
};

export type MarkdownBodyProps = {
  markdown: string;
};

/**
 * 記事ページと同じパーサーとスタイルで Markdown を表示する。
 * 見出しがあるときは目次も出す。
 */
export const MarkdownBody: FC<MarkdownBodyProps> = async ({ markdown }) => {
  const parsed = (await bodyParser.process(markdown)) as ParsedBodyFile;

  return (
    <PostMain>
      <PostContent>
        <Toc content={markdown} />
        <div>{parsed.result}</div>
      </PostContent>
    </PostMain>
  );
};
