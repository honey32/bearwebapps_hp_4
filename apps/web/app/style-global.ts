import { resetCss } from "./style-reset-css";
import { colorSchemes } from "./style-color-scheme";

const css = String.raw;

export const globalCss = css`
  :root {
    ${colorSchemes.light}
    @media (prefers-color-scheme: dark) {
      ${colorSchemes.dark}
    }
    &[data-theme="light"] {
      ${colorSchemes.light};
    }
    &[data-theme="dark"] {
      ${colorSchemes.dark};
    }
  }

  ${resetCss}

  html {
    scroll-behavior: smooth;
    scroll-padding-block-start: 120px;

    &[data-theme="dark"] {
      color-scheme: dark;
    }

    @media (prefers-color-scheme: dark) {
      color-scheme: dark;
    }
  }
`;
