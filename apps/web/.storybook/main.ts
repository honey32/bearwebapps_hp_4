import { fileURLToPath } from "node:url";
import path from "node:path";
import { readFile } from "node:fs/promises";

import { defineMain } from "@storybook/nextjs-vite/node";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(dirname, "..");

const markdownAsString = () => ({
  name: "markdown-as-string",
  enforce: "pre" as const,
  async load(id: string) {
    const file = id.split("?")[0];
    if (!file?.endsWith(".md")) return;

    const source = await readFile(file, "utf8");
    return `export default ${JSON.stringify(source)};`;
  },
});

export default defineMain({
  framework: "@storybook/nextjs-vite",
  addons: ["@storybook/addon-docs"],
  stories: ["../stories/**/*.stories.@(ts|tsx)"],
  features: {
    experimentalRSC: true,
  },
  viteFinal: async (config) => {
    config.oxc = {
      ...config.oxc,
      jsx: {
        runtime: "automatic",
        importSource: "@repo/style",
      },
    };
    config.resolve ??= {};
    config.resolve.alias = {
      ...(config.resolve.alias as Record<string, string> | undefined),
      "@": webRoot,
    };
    config.plugins = [...(config.plugins ?? []), markdownAsString()];

    return config;
  },
});
