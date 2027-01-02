import { visit } from "unist-util-visit";
import type { Plugin } from "unified";
import type {
  Element,
  ElementContent,
  Properties,
  Root,
  RootContent,
} from "hast";

const CLOBBER_PREFIX = "user-content-";
const ORIGINAL_FN_HREF_PREFIX = `#${CLOBBER_PREFIX}fn-`;

type FootnoteRef = {
  identifier: string;
  element: Element;
};

/**
 * 記事末尾にまとまる脚注を、レベル2見出しで区切った章の末尾へ移す。
 * 番号は章ごとに 1 から振り直す。
 * 見た目の HTML は React コンポーネント側に任せ、ここでは差し替え先だけを置く。
 */
export const rehypeChapterFootnotes = (() => {
  return (tree: Root) => {
    const footnotesSection = takeFootnotesSection(tree);
    if (!footnotesSection) return;

    const definitions = collectDefinitions(footnotesSection);
    if (definitions.size === 0) return;

    const chapters = splitChapters(tree.children);
    const nextChildren: RootContent[] = [];

    chapters.forEach((chapter, chapterIndex) => {
      const refs = collectFootnoteRefs(chapter);
      if (refs.length === 0) {
        nextChildren.push(...chapter);
        return;
      }

      const identifiers = uniqueIdentifiers(refs);
      const footnoteItems: Element[] = [];
      const tooltipContents = new Map<string, ElementContent[]>();

      identifiers.forEach((identifier, footnoteIndex) => {
        const definition = definitions.get(identifier);
        if (!definition) return;

        const number = footnoteIndex + 1;
        const footnoteId = chapterFootnoteId(chapterIndex + 1, number);
        const footnoteRefId = chapterFootnoteRefId(chapterIndex + 1, number);
        const chapterRefs = refs.filter((ref) => ref.identifier === identifier);
        const content = footnoteContent(definition);

        chapterRefs.forEach((ref, reuseIndex) => {
          rewriteFootnoteRef(ref.element, {
            href: `#${footnoteId}`,
            id:
              reuseIndex === 0
                ? footnoteRefId
                : `${footnoteRefId}-${reuseIndex + 1}`,
            number,
          });
        });

        tooltipContents.set(footnoteId, content);
        footnoteItems.push({
          type: "element",
          tagName: "chapter-footnote",
          properties: {
            id: footnoteId,
            footnoteRefId,
            footnoteNumber: number,
            reuseCount: chapterRefs.length,
          },
          children: structuredClone(content),
        });
      });

      if (footnoteItems.length === 0) {
        nextChildren.push(...chapter);
        return;
      }

      for (const node of chapter) {
        if (node.type === "element") {
          replaceFootnoteRefs(node, tooltipContents);
        }
      }

      nextChildren.push(...chapter);
      nextChildren.push({
        type: "element",
        tagName: "chapter-footnotes",
        properties: {},
        children: footnoteItems,
      });
    });

    tree.children = nextChildren;
  };
}) satisfies Plugin<unknown[], Root>;

const takeFootnotesSection = (tree: Root): Element | undefined => {
  const index = tree.children.findIndex(
    (node) => node.type === "element" && isFootnotesSection(node),
  );
  if (index === -1) return;

  const [section] = tree.children.splice(index, 1);
  if (!section || section.type !== "element") return;
  return section;
};

const isFootnotesSection = (node: Element): boolean => {
  if (node.tagName !== "section") return false;
  if (hasProperty(node.properties, "dataFootnotes")) return true;
  return classNames(node.properties).includes("footnotes");
};

const collectDefinitions = (section: Element): Map<string, Element> => {
  const definitions = new Map<string, Element>();

  visit(section, "element", (node) => {
    if (node.tagName !== "li") return;
    const id = node.properties.id;
    if (typeof id !== "string") return;
    if (!id.startsWith(`${CLOBBER_PREFIX}fn-`)) return;
    definitions.set(id, node);
  });

  return definitions;
};

const splitChapters = (children: RootContent[]): RootContent[][] => {
  const chapters: RootContent[][] = [];
  let current: RootContent[] = [];

  for (const child of children) {
    if (child.type === "element" && child.tagName === "h2") {
      if (current.length > 0) chapters.push(current);
      current = [child];
      continue;
    }
    current.push(child);
  }

  if (current.length > 0) chapters.push(current);
  return chapters;
};

const collectFootnoteRefs = (chapter: RootContent[]): FootnoteRef[] => {
  const refs: FootnoteRef[] = [];

  for (const node of chapter) {
    visit(node, "element", (element) => {
      if (element.tagName !== "a") return;
      if (!hasProperty(element.properties, "dataFootnoteRef")) return;

      const href = element.properties.href;
      if (typeof href !== "string") return;
      if (!href.startsWith(ORIGINAL_FN_HREF_PREFIX)) return;

      refs.push({
        identifier: `${CLOBBER_PREFIX}fn-${href.slice(ORIGINAL_FN_HREF_PREFIX.length)}`,
        element,
      });
    });
  }

  return refs;
};

const uniqueIdentifiers = (refs: FootnoteRef[]): string[] => {
  const identifiers: string[] = [];
  for (const ref of refs) {
    if (!identifiers.includes(ref.identifier)) identifiers.push(ref.identifier);
  }
  return identifiers;
};

const rewriteFootnoteRef = (
  element: Element,
  options: { href: string; id: string; number: number },
) => {
  element.properties.href = options.href;
  element.properties.id = options.id;
  element.properties.footnoteNumber = options.number;
};

const replaceFootnoteRefs = (
  parent: Element,
  tooltipContents: Map<string, ElementContent[]>,
) => {
  const nextChildren: ElementContent[] = [];

  for (const child of parent.children) {
    if (child.type === "element") {
      replaceFootnoteRefs(child, tooltipContents);
    }

    const marker = toFootnoteRefElement(child, tooltipContents);
    nextChildren.push(marker ?? child);
  }

  parent.children = nextChildren;
};

const toFootnoteRefElement = (
  node: ElementContent,
  tooltipContents: Map<string, ElementContent[]>,
): Element | undefined => {
  const ref = footnoteRefFromNode(node);
  if (!ref) return;

  const href = ref.properties.href;
  const refId = ref.properties.id;
  if (typeof href !== "string" || typeof refId !== "string") return;
  if (!href.startsWith("#")) return;

  const content = tooltipContents.get(href.slice(1));
  if (!content) return;

  return {
    type: "element",
    tagName: "footnote-ref",
    properties: {
      href,
      id: refId,
      footnoteNumber: ref.properties.footnoteNumber,
      tooltipId: `${refId}-tooltip`,
    },
    children: structuredClone(content),
  };
};

const footnoteRefFromNode = (node: ElementContent): Element | undefined => {
  if (node.type !== "element") return;

  if (
    node.tagName === "a" &&
    hasProperty(node.properties, "dataFootnoteRef")
  ) {
    return node;
  }

  if (node.tagName !== "sup") return;

  return node.children.find(
    (child): child is Element =>
      child.type === "element" &&
      child.tagName === "a" &&
      hasProperty(child.properties, "dataFootnoteRef"),
  );
};

const footnoteContent = (definition: Element): ElementContent[] => {
  const clone = structuredClone(definition);
  removeBackrefs(clone);
  return clone.children;
};

const removeBackrefs = (node: Element) => {
  const nextChildren: ElementContent[] = [];

  for (const child of node.children) {
    if (child.type === "element" && isBackref(child)) {
      const previous = nextChildren[nextChildren.length - 1];
      if (previous?.type === "text") {
        previous.value = previous.value.replace(/\s+$/u, "");
        if (previous.value === "") nextChildren.pop();
      }
      continue;
    }

    if (child.type === "element") removeBackrefs(child);
    nextChildren.push(child);
  }

  node.children = nextChildren;
};

const isBackref = (node: Element): boolean => {
  return hasProperty(node.properties, "dataFootnoteBackref");
};

const chapterFootnoteId = (chapter: number, number: number): string => {
  return `${CLOBBER_PREFIX}fn-c${chapter}-${number}`;
};

const chapterFootnoteRefId = (chapter: number, number: number): string => {
  return `${CLOBBER_PREFIX}fnref-c${chapter}-${number}`;
};

const hasProperty = (properties: Properties, key: string): boolean => {
  const value = properties[key];
  return value !== undefined && value !== null && value !== false;
};

const classNames = (properties: Properties): string[] => {
  const value = properties.className;
  if (!value) return [];
  if (Array.isArray(value)) return value.map(String);
  return String(value).split(/\s+/u).filter(Boolean);
};
