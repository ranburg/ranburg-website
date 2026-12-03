import { TOOLS_CONFIG, type ToolConfig, type ToolFaq } from "./toolsConfig";
import { TOOL_UNIQUE_FAQS } from "./seoGrowthConfig";
import { getStudentTool } from "./studentTools";

export interface SeoComparisonRow {
  feature: string;
  left: string;
  right: string;
}

export interface SeoComparisonTable {
  leftLabel: string;
  rightLabel: string;
  rows: SeoComparisonRow[];
  caption: string;
}

export interface ToolSeoSections {
  whatIs: string;
  whyUse: string;
  howItWorks: string;
  examples: string[];
  benefits: string[];
  useCases: string[];
  compatibility: string;
  commonIssues: string;
  privacy: string;
  comparison: SeoComparisonTable | null;
  faq: ToolFaq[];
  relatedSlugs: string[];
  lastUpdated: string;
  wordCountHint: number;
}

/** Bump when the on-page tool copy changes, so the tools sitemap lastmod moves. */
export const TOOL_SEO_CONTENT_UPDATED = "2026-12-04";

const BOILERPLATE_FAQ =
  /no account, subscription, or credit card|no app, extension, or install step|process data in your browser whenever possible|responsive on iphone safari|many browser-side tools keep working|calculation runs in the browser on this page|use .+ online for free — fast, secure/i;

function isBoilerplateFaq(item: ToolFaq): boolean {
  return BOILERPLATE_FAQ.test(`${item.question} ${item.answer}`);
}

function normalizeCopy(value: string): string {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

let repeatedFaqAnswers: Set<string> | null = null;

/** Answers copied onto more than one tool are not treated as that tool's own content. */
function repeatedAnswers(): Set<string> {
  if (repeatedFaqAnswers) return repeatedFaqAnswers;
  const counts = new Map<string, number>();
  for (const tool of TOOLS_CONFIG) {
    const seen = new Set<string>();
    for (const item of tool.faq) {
      const answer = normalizeCopy(item.answer);
      if (!answer || seen.has(answer)) continue;
      seen.add(answer);
      counts.set(answer, (counts.get(answer) ?? 0) + 1);
    }
  }
  repeatedFaqAnswers = new Set([...counts.entries()].filter(([, count]) => count > 1).map(([answer]) => answer));
  return repeatedFaqAnswers;
}

/** FAQs written for this tool. Shared answers, and answers that only repeat the formula or example, are omitted. */
export function editorialToolFaqs(tool: ToolConfig): ToolFaq[] {
  const student = getStudentTool(tool.slug);
  const echo = new Set(
    [tool.shortDescription, tool.formula, student?.summary, student?.example]
      .filter((value): value is string => Boolean(value))
      .map((value) => normalizeCopy(value))
  );
  const repeated = repeatedAnswers();
  const seen = new Set<string>();
  const faqs: ToolFaq[] = [];
  for (const item of [...tool.faq, ...(TOOL_UNIQUE_FAQS[tool.slug] ?? [])]) {
    if (isBoilerplateFaq(item)) continue;
    const answer = normalizeCopy(item.answer);
    const formula = tool.formula ? normalizeCopy(tool.formula) : "";
    if (!answer || echo.has(answer) || repeated.has(answer)) continue;
    if (formula.length > 24 && answer.includes(formula)) continue;
    const key = item.question.toLowerCase().replace(/\s+/g, " ").trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    faqs.push(item);
  }
  return faqs;
}

export function toolWorkedExample(tool: ToolConfig): string {
  return getStudentTool(tool.slug)?.example?.trim() ?? "";
}

/** Unique fields only. No shared "who it is for" essay. */
export function generateToolSeoSections(tool: ToolConfig): ToolSeoSections {
  const formula = tool.formula?.trim() ?? "";
  const example = toolWorkedExample(tool);
  const whatIs = [tool.shortDescription.trim(), formula].filter(Boolean).join(" ");
  const faq = editorialToolFaqs(tool);
  return {
    whatIs,
    whyUse: example,
    howItWorks: tool.howToUse.join(" "),
    examples: example ? [example] : [],
    benefits: [],
    useCases: [],
    compatibility: "",
    commonIssues: "",
    privacy: "",
    comparison: null,
    faq,
    relatedSlugs: [],
    lastUpdated: TOOL_SEO_CONTENT_UPDATED,
    wordCountHint: whatIs.split(/\s+/).filter(Boolean).length,
  };
}

/** Honest card badge — never invent usage counts. */
export function getToolUseCountPlaceholder(_slug?: string): string {
  return "Free · No signup";
}
