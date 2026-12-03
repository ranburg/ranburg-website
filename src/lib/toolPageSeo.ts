import type { ToolConfig, ToolCategoryId } from "@/lib/toolsConfig";
import { TOOL_PRIMARY_KEYWORDS } from "@/lib/seoGrowthConfig";
import type { AppLocale } from "@/i18n/routing";

/** Schema.org-friendly applicationCategory (not marketing badges). */
export function getSoftwareApplicationCategory(category: ToolCategoryId): string {
  switch (category) {
    case "financial":
      return "FinanceApplication";
    case "developer":
      return "DeveloperApplication";
    case "salesforce":
      return "BusinessApplication";
    case "productivity":
      return "UtilitiesApplication";
    case "design":
      return "MultimediaApplication";
    default:
      return "UtilitiesApplication";
  }
}

/** Primary keyword for a tool — config override or derived from title. */
export function getToolPrimaryKeyword(tool: ToolConfig): string {
  return TOOL_PRIMARY_KEYWORDS[tool.slug] ?? tool.title;
}

const SMALL_WORDS = new Set(["to", "vs", "and", "of", "for", "in", "or"]);

/** Display casing for H1 / title: "EMI calculator" → "EMI Calculator". */
export function formatKeywordAsHeading(keyword: string): string {
  return keyword
    .trim()
    .split(/\s+/)
    .map((word, i) => {
      if (i > 0 && SMALL_WORDS.has(word.toLowerCase())) return word.toLowerCase();
      if (word === word.toUpperCase() && word.length > 1) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/** Visible H1 — must match the primary search query, not a marketing subtitle. */
export function buildToolPageH1(tool: ToolConfig, locale: AppLocale = "en"): string {
  if (locale !== "en" && tool.title.trim()) return tool.title.trim();
  return formatKeywordAsHeading(getToolPrimaryKeyword(tool));
}

/** CTR-tuned titles for queries that already get impressions. */
const CTR_TITLE_OVERRIDES: Record<string, string> = {
  "heic-to-jpg": "Convert HEIC to JPG Online Free (No App) | Ranburg",
  "age-calculator": "Age Calculator from Date of Birth | Ranburg",
  "keyword-density-checker": "Free Keyword Density Checker Online | Ranburg",
  "instagram-revenue-calculator": "Instagram Earnings Calculator (1k+) | Ranburg",
  "instagram-profile-insights": "Free Instagram Stats Checker | Ranburg",
  "youtube-hashtag-generator": "YouTube Hashtag Generator Free | Ranburg",
  "youtube-channel-insights": "YouTube Channel Analytics Checker | Ranburg",
  "schema-markup-generator": "Free Schema Markup Generator | Ranburg",
  "youtube-thumbnail-checker": "YouTube Thumbnail Checker Free | Ranburg",
  "percentage-calculator": "Percentage Calculator Online Free | Ranburg",
  "bmi-calculator": "BMI Calculator Online Free | Ranburg",
  "fd-calculator": "FD Calculator India — Maturity | Ranburg",
  "unix-timestamp-converter": "Unix Timestamp Converter Free | Ranburg",
  "discount-calculator": "Discount Calculator Online Free | Ranburg",
  "rd-calculator": "RD Calculator India Free | Ranburg",
  "calorie-calculator": "Calorie Calculator (BMR) Free | Ranburg",
};

function looksLikeEnglishSeoTitle(value: string): boolean {
  const letters = value.replace(/[^\p{L}]/gu, "");
  return /[A-Za-z]/.test(letters) && !/[^\u0000-\u007F]/.test(letters);
}

/** Title is the tool's own name. No shared "Free Online Tool" suffix. */
export function buildToolPageTitle(tool: ToolConfig): string {
  const override = CTR_TITLE_OVERRIDES[tool.slug];
  if (override) return override.slice(0, 60);
  const primary = formatKeywordAsHeading(getToolPrimaryKeyword(tool));
  return `${primary} | Ranburg`.slice(0, 60);
}

/** Prefer native-script titles; many locale JSON files still copy English seoTitle. */
export function buildLocalizedToolDocumentTitle(tool: ToolConfig, locale: AppLocale): string {
  if (locale === "en") return buildToolPageTitle(tool);
  const seoTitle = tool.seo.title?.trim();
  if (seoTitle && !looksLikeEnglishSeoTitle(seoTitle)) return seoTitle.slice(0, 60);
  const titled = `${tool.title} | Ranburg`;
  return titled.length <= 60 ? titled : tool.title.slice(0, 60);
}

export function buildLocalizedToolDescription(tool: ToolConfig, locale: AppLocale): string {
  if (locale === "en") return buildToolPageDescription(tool);
  const seoDescription = tool.seo.description?.trim();
  if (seoDescription && !looksLikeEnglishSeoTitle(seoDescription)) return seoDescription.slice(0, 160);
  return (tool.shortDescription || buildToolPageDescription(tool)).slice(0, 160);
}

/** The tool's own sentence. No shared "free online / no signup" closer. */
export function buildToolPageDescription(tool: ToolConfig): string {
  return tool.shortDescription.replace(/\s+/g, " ").trim().slice(0, 160);
}

export function buildToolPageKeywords(tool: ToolConfig): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of [getToolPrimaryKeyword(tool), tool.title, ...tool.seo.keywords]) {
    const value = raw.trim();
    const key = value.toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(value);
  }
  return out.slice(0, 8);
}
