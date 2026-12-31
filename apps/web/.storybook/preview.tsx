import { definePreview } from "@storybook/nextjs-vite";
import addonDocs from "@storybook/addon-docs";

import { ThemedPreview } from "./themed-preview";

type Theme = "neutral" | "light" | "dark";

export default definePreview({
  addons: [addonDocs()],
  parameters: {
    layout: "fullscreen",
    controls: {
      expanded: true,
    },
    nextjs: {
      appDirectory: true,
    },
    react: {
      rsc: true,
    },
  },
  globalTypes: {
    theme: {
      description: "記事ページと同じカラーモード",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "neutral", title: "System" },
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "neutral",
  },
  decorators: [
    (Story, context) => (
      <ThemedPreview theme={(context.globals.theme as Theme) ?? "neutral"}>
        <Story />
      </ThemedPreview>
    ),
  ],
});
