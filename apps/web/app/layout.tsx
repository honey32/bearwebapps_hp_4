import type { Metadata } from "next";

import { GlobalStyle } from "@repo/style/global-style";

import { globalCss } from "./style-global";
import { HTML } from "./HTML";
import { sharedOpenGraphMetadata } from "./_common/shared-og-metadata";
import { font_noto_sans_jp } from "./_common/fonts";

export const metadata: Metadata = {
  title: { default: "Honey32", template: "%s | Honey32" },
  description: "Honey 32 bear web apps",
  openGraph: sharedOpenGraphMetadata,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <HTML lang="ja">
      <GlobalStyle>{globalCss}</GlobalStyle>
      <body className={font_noto_sans_jp.className}>{children}</body>
    </HTML>
  );
}
