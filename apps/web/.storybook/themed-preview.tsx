"use client";

import { type ReactNode, useEffect } from "react";

import { GlobalStyle } from "@repo/style/global-style";

import { globalCss } from "../app/style-global";

type Theme = "neutral" | "light" | "dark";

export const ThemedPreview = ({
  theme,
  children,
}: {
  theme: Theme;
  children: ReactNode;
}) => {
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light" || theme === "dark") {
      root.dataset.theme = theme;
    } else {
      delete root.dataset.theme;
    }
  }, [theme]);

  return (
    <>
      <GlobalStyle>{globalCss}</GlobalStyle>
      <div
        style={{
          minHeight: "100vh",
          fontFamily: '"Noto Sans JP", sans-serif',
          backgroundColor: "var(--color-bg-back)",
          color: "var(--color-text)",
        }}
      >
        {children}
      </div>
    </>
  );
};
