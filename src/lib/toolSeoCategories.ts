import type { ToolConfig } from "./toolsConfig";
import { TOOLS_CONFIG } from "./toolsConfig";
import { getStudentTool } from "./studentTools";

export const SEO_CATEGORY_SLUGS = [
  "seo",
  "image",
  "pdf",
  "social-media",
  "developer",
  "business",
  "text",
  "calculators",
  "generators",
] as const;

export type SeoCategorySlug = (typeof SEO_CATEGORY_SLUGS)[number];

export interface SeoCategoryHub {
  slug: SeoCategorySlug;
  label: string;
  headline: string;
  description: string;
  intro: string;
  icon: string;
  gradient: string;
  keywords: string[];
  relatedSlugs: SeoCategorySlug[];
  faq: { question: string; answer: string }[];
}

/** Primary nav category order (8 hubs) */
export const PRIMARY_CATEGORY_SLUGS: SeoCategorySlug[] = [
  "seo",
  "image",
  "pdf",
  "social-media",
  "developer",
  "business",
  "text",
  "calculators",
];

/** Maps each tool slug to one or more SEO category hubs */
export const TOOL_SEO_CATEGORY_MAP: Record<string, SeoCategorySlug[]> = {
  "jpg-to-png": ["image"],
  "png-to-jpg": ["image"],
  "webp-to-png": ["image"],
  "png-to-webp": ["image"],
  "image-compressor": ["image"],
  "image-resizer": ["image"],
  "crop-image": ["image"],
  "image-to-base64": ["image", "developer"],
  "base64-to-image": ["image", "developer"],
  "remove-exif": ["image"],
  "heic-to-jpg": ["image"],
  "svg-to-png": ["image"],
  "image-converter": ["image", "developer"],

  "pdf-merge": ["pdf", "business"],
  "pdf-split": ["pdf", "business"],
  "pdf-compressor": ["pdf", "business"],
  "pdf-to-jpg": ["pdf", "image"],
  "jpg-to-pdf": ["pdf", "image"],
  "word-to-pdf": ["pdf", "business"],
  "pdf-page-extractor": ["pdf", "business"],
  "pdf-page-remover": ["pdf", "business"],
  "pdf-page-reorder": ["pdf", "business"],
  "pdf-to-text": ["pdf", "text", "business"],
  "pdf-tools": ["pdf", "business"],

  "keyword-density-checker": ["seo", "text"],
  "meta-tag-generator": ["seo"],
  "robots-txt-generator": ["seo", "developer"],
  "xml-sitemap-generator": ["seo", "developer"],
  "open-graph-generator": ["seo", "social-media"],
  "schema-markup-generator": ["seo", "developer"],
  "url-encoder-decoder": ["seo", "developer", "text"],
  "word-counter": ["seo", "text"],
  "slug-generator": ["seo", "text"],

  "youtube-tags-generator": ["social-media", "seo"],
  "youtube-description-generator": ["social-media", "seo"],
  "youtube-hashtag-generator": ["social-media", "seo"],
  "instagram-hashtag-generator": ["social-media", "seo"],
  "instagram-engagement-calculator": ["social-media", "calculators"],
  "tiktok-engagement-calculator": ["social-media", "calculators"],
  "tiktok-earnings-calculator": ["social-media", "calculators"],
  "social-media-character-counter": ["social-media", "text"],

  "profit-margin-calculator": ["business", "calculators"],
  "roi-calculator": ["business", "calculators"],
  "break-even-calculator": ["business", "calculators"],

  "qr-code-generator": ["generators", "business"],
  "linkedin-formatter": ["seo", "text", "business"],
  "lorem-ipsum": ["seo", "text", "generators"],
  "case-converter": ["seo", "text"],
  "glassmorphism-generator": ["seo", "generators"],
  "json-formatter": ["developer"],
  "text-diff-checker": ["developer", "text"],
  "markdown-preview": ["developer", "text"],
  "sql-formatter": ["developer"],
  minifier: ["developer"],
  "regex-tester": ["developer"],
  "uuid-generator": ["developer", "generators"],
  "password-generator": ["developer", "generators"],
  "base64-encoder": ["developer", "text"],
  "qr-generator": ["generators", "business"],
  "unit-converter": ["business", "calculators"],
  sip: ["calculators", "business"],
  swp: ["calculators", "business"],
  emi: ["calculators", "business"],
  "ltv-cac": ["calculators", "business"],
  "twitch-sub-revenue": ["calculators", "business"],
  "age-calculator": ["calculators"],
  "currency-converter": ["calculators", "business"],
  "gst-calculator": ["calculators", "business"],
  "invoice-generator": ["calculators", "business"],
  "loan-foreclosure-calculator": ["calculators", "business"],
  "youtube-channel-insights": ["business", "seo"],
  "instagram-profile-insights": ["business", "seo"],
  "youtube-revenue-calculator": ["calculators", "business", "seo"],
  "instagram-revenue-calculator": ["calculators", "business", "seo"],
  "adsense-revenue-calculator": ["calculators", "business", "seo"],
  "cron-generator": ["developer", "generators"],
  "formula-generator": ["developer", "generators"],
  "soql-builder": ["developer", "generators"],
  "validation-rule-generator": ["developer", "generators"],
  "apex-test-generator": ["developer", "generators"],
  "flow-formula-builder": ["developer", "generators"],
  "date-formula-helper": ["developer"],
  "governor-limits-calculator": ["calculators", "developer"],
  "omnistudio-expression-builder": ["developer", "generators"],
  "revenue-cloud-pricing-calculator": ["calculators", "business"],

  "safe-zone-checker": ["social-media", "image"],
  "youtube-thumbnail-checker": ["social-media", "image"],
  "social-image-size-checker": ["social-media", "image"],
  "compress-to-exact-size": ["image"],
  "youtube-chapter-generator": ["social-media", "generators"],

  "avif-to-jpg": ["image"],
  "jpg-to-avif": ["image"],
  "opus-to-mp3": ["generators"],
  "csv-to-json": ["developer"],
  "json-to-csv": ["developer"],
  "excel-to-csv": ["developer", "business"],
  "face-blur": ["image"],

  "burn-rate-runway-calculator": ["business", "calculators"],
  "freelancer-hourly-rate-calculator": ["business", "calculators"],
  "ab-test-significance-calculator": ["business", "calculators"],
  "ai-crawler-robots-checker": ["seo", "developer"],
  "llms-txt-generator": ["seo", "generators"],
  "jwt-decoder": ["developer"],

  "ctc-in-hand-calculator": ["calculators", "business"],
  "tds-calculator": ["calculators", "business"],
  "hra-exemption-calculator": ["calculators", "business"],
  "gratuity-calculator": ["calculators", "business"],
  "hsn-sac-finder": ["business", "generators"],
  "ifsc-finder": ["business", "generators"],
  "lic-maturity-calculator": ["calculators", "business"],
  "pf-calculator": ["calculators", "business"],
  "ppf-calculator": ["calculators", "business"],
  "home-loan-vs-mutual-fund": ["calculators", "business"],
  "rent-vs-buy-calculator": ["calculators", "business"],
  "resume-builder": ["business", "generators"],
  "pdf-signer": ["pdf", "business"],
  "screen-recorder": ["generators"],
  "color-background-remover": ["image"],

  "percentage-calculator": ["calculators"],
  "percentage-change-calculator": ["calculators"],
  "bmi-calculator": ["calculators"],
  "cagr-calculator": ["calculators", "business"],
  "fd-calculator": ["calculators", "business"],
  "simple-interest-calculator": ["calculators"],
  "vat-calculator": ["calculators", "business"],
  "unix-timestamp-converter": ["developer"],
  "utm-builder": ["seo", "generators"],
  "sha256-hash-generator": ["developer"],
  "color-converter": ["developer", "generators"],
  "working-days-calculator": ["calculators", "business"],
  "number-to-words": ["calculators", "business"],
  "html-encoder": ["developer"],
  "aspect-ratio-calculator": ["image", "social-media"],
  "duplicate-line-remover": ["text", "seo"],
  "find-and-replace": ["text"],
  "hours-calculator": ["calculators"],
  "readability-checker": ["seo", "text"],
  "random-number-generator": ["generators", "developer"],
  "discount-calculator": ["calculators"],
  "rd-calculator": ["calculators", "business"],
  "inflation-calculator": ["calculators"],
  "calorie-calculator": ["calculators"],
  "password-strength-checker": ["developer", "generators"],
  "date-difference-calculator": ["calculators"],
  "roman-numeral-converter": ["generators"],
  "text-to-binary": ["developer", "text"],
  "tip-calculator": ["calculators"],
  "average-calculator": ["calculators"],
  "px-to-rem-converter": ["developer"],
  "water-intake-calculator": ["calculators"],

  "step-up-sip-calculator": ["calculators"],
  "lumpsum-calculator": ["calculators"],
  "goal-sip-calculator": ["calculators"],
  "xirr-calculator": ["calculators", "business"],
  "stock-average-calculator": ["calculators"],
  "fire-calculator": ["calculators"],
  "home-loan-eligibility-calculator": ["calculators"],
  "css-gradient-generator": ["generators", "developer"],
  "box-shadow-generator": ["generators", "developer"],
  "color-palette-generator": ["generators", "developer"],
  "json-to-typescript": ["developer"],
  "number-base-converter": ["developer"],
  "pomodoro-timer": ["business"],
  "typing-speed-test": ["text", "business"],
  "time-zone-converter": ["business", "calculators"],
  "cgpa-to-percentage-calculator": ["calculators"],
};

export const SEO_CATEGORY_HUBS: SeoCategoryHub[] = [
  {
    slug: "seo",
    label: "SEO Tools",
    headline: "Free SEO Tools for Content & Web Professionals",
    description:
      "Optimize content, formatting, and on-page elements with free SEO utilities — no signup, instant results in your browser.",
    intro: `Ranburg's free SEO tools help marketers, content writers, and web professionals polish copy, structure pages, and speed up everyday optimization tasks without expensive subscriptions. Whether you are drafting meta-friendly text, previewing social hooks, or generating placeholder content for wireframes, each tool runs entirely in your browser so your data stays private.

Our SEO toolkit focuses on practical utilities that support on-page SEO workflows: formatting LinkedIn posts for engagement, converting text cases for URLs and titles, generating Lorem Ipsum for design mockups, and building glassmorphism CSS for modern landing pages. These tools complement your primary SEO stack — they do not replace keyword research platforms, but they remove friction from content production.

Every tool is free, fast, and mobile-friendly. Results update instantly as you type, with one-click copy for easy paste into CMS, social schedulers, or code editors. Ranburg builds these utilities to demonstrate our engineering quality while helping professionals worldwide work smarter.

Bookmark your favorites and explore related developer and text tools to complete your workflow. New SEO utilities are added regularly based on search demand and user feedback.`,
    icon: "Search",
    gradient: "from-emerald-500 to-teal-500",
    keywords: ["SEO tools", "free SEO tools", "content optimization", "on-page SEO"],
    relatedSlugs: ["text", "image", "social-media"],
    faq: [
      { question: "Are Ranburg SEO tools free?", answer: "Yes. All SEO tools on Ranburg.com are free with no account required." },
      { question: "Is my content sent to a server?", answer: "Most tools process data locally in your browser. Your text never leaves your device unless a tool explicitly fetches external data." },
      { question: "Can I use these tools for client work?", answer: "Yes. You may use outputs freely for personal and commercial projects." },
      { question: "Do these tools replace Ahrefs or Semrush?", answer: "No. They complement keyword and analytics platforms by handling formatting, text, and utility tasks." },
      { question: "How often are new SEO tools added?", answer: "We publish new utilities based on search trends and user requests. Check the Recently Added section on the tools hub." },
    ],
  },
  {
    slug: "image",
    label: "Image Tools",
    headline: "Free Online Image Tools — Convert, Compress & Edit",
    description:
      "Convert HEIC to JPG, JPG to PNG, PNG to WebP, and more. Compress, resize, crop, and strip EXIF in your browser — free, secure, no signup.",
    intro: `Ranburg image tools help designers, developers, marketers, and everyday iPhone users convert, optimize, and prepare images without Photoshop or risky cloud uploads. Convert HEIC to JPG for Windows and email, JPG to PNG for graphics, PNG to WebP for faster sites, compress photos for blogs, resize for social banners, crop screenshots, strip EXIF metadata, or encode images to Base64 — all processed locally in your browser whenever possible.

Privacy is built in: your photos are not harvested into a random converter account. That makes these utilities safer for client assets, product photography, and personal albums. Each tool page includes deep guides, comparison tables, FAQs, HowTo schema, and links to related converters so Google and users can see a complete Image Tools topic cluster — not a thin standalone widget.

Whether you are opening iPhone HEIC files on Windows, optimizing a blog hero, preparing app assets, or converting SVG logos to PNG, Ranburg image tools deliver instant results with clear steps and mobile-friendly interfaces. Start with HEIC to JPG, Image Compressor, or JPG to PNG, then chain related tools from this hub.`,
    icon: "Image",
    gradient: "from-orange-500 to-rose-500",
    keywords: [
      "image tools",
      "heic to jpg",
      "jpg to png",
      "image compressor",
      "webp converter",
      "free image converter",
      "convert heic online",
    ],
    relatedSlugs: ["pdf", "seo", "developer"],
    faq: [
      { question: "Are images uploaded to Ranburg?", answer: "No. Image tools process files locally in your browser whenever possible." },
      { question: "What formats are supported?", answer: "PNG, JPG, WebP, GIF, SVG, and HEIC (where the browser supports decoding)." },
      { question: "Are image tools free?", answer: "Yes. No signup, no watermarks, no account required." },
      { question: "Can I convert HEIC from iPhone?", answer: "Yes. Use the HEIC to JPG Converter to make photos compatible with Windows, email, and most websites." },
      { question: "Can I compress images for web?", answer: "Yes. Use the Image Compressor to reduce file size with quality control." },
      { question: "Is batch processing supported?", answer: "Convert files one after another on each tool page. Check the tool UI for multi-file options when available." },
    ],
  },
  {
    slug: "pdf",
    label: "PDF Tools",
    headline: "Free Online PDF Tools",
    description:
      "Merge, split, compress, and convert PDFs — client-side PDF utilities with drag-and-drop.",
    intro: `Ranburg PDF tools let you merge contracts, split reports, compress large files, extract pages, remove unwanted pages, and convert between PDF and JPG — without Adobe Acrobat or cloud uploads. Every operation runs in your browser using pdf-lib and PDF.js, keeping sensitive documents on your machine.

Freelancers, students, and business teams use our PDF toolkit for invoices, proposals, scans, and marketing collateral. Drag-and-drop multiple files, reorder merges, specify page ranges for extraction, and download results instantly.

Explore related image and business tools for JPG-to-PDF workflows, invoice generation, and document preparation.`,
    icon: "FileText",
    gradient: "from-red-500 to-orange-500",
    keywords: ["pdf tools", "merge pdf", "split pdf", "pdf compressor"],
    relatedSlugs: ["image", "business", "generators"],
    faq: [
      { question: "Are PDFs uploaded to a server?", answer: "No. PDF processing is client-side in your browser." },
      { question: "Is there a file size limit?", answer: "Browser memory limits apply; most files under 50MB work well." },
      { question: "Can I merge multiple PDFs?", answer: "Yes. Use PDF Merge to combine files in order." },
      { question: "Can I convert PDF to JPG?", answer: "Yes. PDF to JPG renders each page as a downloadable image." },
      { question: "Are PDF tools free?", answer: "Yes. All PDF utilities on Ranburg.com are free." },
    ],
  },
  {
    slug: "social-media",
    label: "Social Media Tools",
    headline: "Free Social Media Tools for Creators",
    description:
      "YouTube tags, Instagram hashtags, engagement calculators, and character counters — grow your creator workflow.",
    intro: `Ranburg social media tools help YouTube, Instagram, and TikTok creators optimize content, estimate earnings, and craft platform-perfect copy. Generate video tags and descriptions, build hashtag sets, calculate engagement rates, estimate TikTok earnings, and count characters against each platform's limits.

These utilities complement Ranburg's YouTube and Instagram analytics calculators. Use them together to plan content, benchmark performance, and ship posts faster. All tools are free, mobile-friendly, and process data locally where possible.

Bookmark your favorites and explore revenue calculators in the Business and Calculators categories for full creator monetization planning.`,
    icon: "Share2",
    gradient: "from-pink-500 to-violet-500",
    keywords: ["social media tools", "youtube tags generator", "instagram hashtag", "tiktok calculator"],
    relatedSlugs: ["seo", "calculators", "business"],
    faq: [
      { question: "Are social media tools free?", answer: "Yes. All creator utilities on Ranburg.com are free." },
      { question: "Do you store my content?", answer: "No. Inputs are processed in your browser." },
      { question: "Can I use generated tags commercially?", answer: "Yes. Outputs are yours to use on any channel." },
      { question: "Are engagement rates accurate?", answer: "Calculators use standard formulas; actual platform analytics may differ slightly." },
      { question: "Which platforms are supported?", answer: "YouTube, Instagram, TikTok, Twitter/X, and LinkedIn character limits." },
    ],
  },
  {
    slug: "developer",
    label: "Developer Tools",
    headline: "Free Online Developer Tools",
    description:
      "Format JSON, test regex, encode Base64, build SOQL, and more — browser-based developer utilities trusted by engineers.",
    intro: `Ranburg developer tools are built for software engineers, Salesforce admins, and technical teams who need reliable utilities without installing desktop apps. From JSON and SQL formatters to regex testers, UUID generators, and Salesforce-specific builders, every tool delivers instant feedback in a clean interface optimized for daily development work.

Privacy matters: the majority of our developer utilities run client-side using modern browser APIs. Your source code, queries, and test data are not uploaded to Ranburg servers. This makes our tools safe for prototyping with sample data and debugging production-like payloads in sandbox environments.

The collection spans general-purpose utilities and Salesforce-specialized generators including SOQL builders, Apex test scaffolds, cron expression generators, and OmniStudio expression helpers. Whether you are a full-stack developer, DevOps engineer, or Salesforce consultant, you will find tools that save hours of repetitive formatting and boilerplate writing.

All tools are responsive, keyboard-friendly where applicable, and include SEO-rich documentation below each utility so you can learn while you work. Explore calculators and generators categories for related utilities, or use the site-wide search to jump directly to any tool.`,
    icon: "Code2",
    gradient: "from-blue-500 to-indigo-500",
    keywords: ["developer tools", "online dev tools", "JSON formatter", "regex tester"],
    relatedSlugs: ["generators", "calculators", "text"],
    faq: [
      { question: "Which programming languages are supported?", answer: "Tools target web standards: JavaScript regex, JSON, SQL formatting, Base64, and Salesforce-specific languages like SOQL and Apex." },
      { question: "Are developer tools free?", answer: "Yes. Every developer tool on Ranburg.com is free to use." },
      { question: "Can I use these at work?", answer: "Yes. Outputs are yours to use in personal and commercial projects." },
      { question: "Do tools work offline?", answer: "After the page loads, most tools work without network access except currency and similar API-backed utilities." },
      { question: "Where are Salesforce tools?", answer: "Salesforce-specific utilities appear here and in the dedicated Salesforce Tool Hub at /tools/salesforce." },
    ],
  },
  {
    slug: "text",
    label: "Text Tools",
    headline: "Free Online Text Tools",
    description:
      "Convert case, format LinkedIn posts, generate placeholder text, and encode strings — fast text utilities for writers and developers.",
    intro: `Text tools on Ranburg.com help writers, marketers, and developers manipulate strings quickly without spreadsheet formulas or one-off scripts. Convert between camelCase, snake_case, and Title Case; preview LinkedIn hooks; generate Lorem Ipsum paragraphs; or encode text to Base64 — all in one bookmarkable toolkit.

Each utility is designed for speed: paste your text, get results instantly, and copy with one click. Advanced options are available where power users need finer control, such as custom Lorem Ipsum counts or Unicode-aware case conversion. Because processing happens in your browser, confidential drafts and client copy remain on your device.

Text utilities bridge creative and technical workflows. Content teams use case converters for URL slugs and API field names. Social media managers preview LinkedIn formatting before publishing. Designers generate placeholder copy for Figma and Webflow mockups. Developers embed Base64 strings directly into HTML and CSS prototypes.

Explore related SEO and developer categories for overlapping utilities, or search the full catalog from the tools hub. Ranburg adds text tools based on real search demand to keep the collection practical and high-quality.`,
    icon: "Type",
    gradient: "from-violet-500 to-purple-500",
    keywords: ["text tools", "case converter", "text formatter", "online text utility"],
    relatedSlugs: ["seo", "developer", "generators"],
    faq: [
      { question: "Do text tools support Unicode and emoji?", answer: "Yes. Case conversion and encoding tools handle Unicode characters including emoji and accented letters." },
      { question: "Is there a character limit?", answer: "Browser memory applies practical limits, but typical article-length text works without issue." },
      { question: "Are text tools free?", answer: "Yes. All text utilities are free with no registration." },
      { question: "Can I format LinkedIn posts?", answer: "Yes. Use the LinkedIn Formatter for hook previews, character counts, and Unicode bold styling." },
      { question: "Which text tool is best for URLs?", answer: "The Case Converter produces kebab-case and snake_case slugs ideal for URLs and file names." },
    ],
  },
  {
    slug: "business",
    label: "Business Tools",
    headline: "Free Business & Productivity Tools",
    description:
      "Currency conversion, GST calculation, PDF utilities, and business metrics — free tools for founders, finance, and operations teams.",
    intro: `Business tools on Ranburg.com support founders, finance teams, freelancers, and operations professionals with calculators and utilities that simplify everyday decisions. Convert currencies with live ECB reference rates, calculate India GST inclusive and exclusive amounts, merge PDF documents client-side, or model SaaS metrics like LTV and CAC — without spreadsheets or paid SaaS subscriptions.

Our business toolkit emphasizes accuracy and transparency. Financial calculators display formulas and assumptions so you understand every output. GST tools support standard India tax slabs with CGST/SGST splits for intra-state transactions. PDF utilities process files locally, keeping contracts and invoices private on your machine.

Whether you are preparing investor updates, quoting international clients, or estimating creator revenue, these tools deliver fast answers you can screenshot, export, or discuss in meetings. Each page includes detailed SEO content, FAQs, and links to related calculators so you can explore the full Ranburg toolkit in one session.

Ranburg publishes free business tools based on real search demand. Business tools remain free forever as part of our commitment to useful, discoverable web utilities.`,
    icon: "BarChart3",
    gradient: "from-amber-500 to-orange-500",
    keywords: ["business tools", "GST calculator", "currency converter", "PDF tools"],
    relatedSlugs: ["calculators", "generators", "seo"],
    faq: [
      { question: "Are business calculators accurate?", answer: "Calculators use standard formulas documented on each page. Financial outputs are estimates, not professional tax or investment advice." },
      { question: "Is GST calculated for India only?", answer: "Yes. The GST calculator supports India CGST/SGST slabs at 5%, 12%, 18%, and 28%." },
      { question: "Are PDF files uploaded to Ranburg?", answer: "No. PDF merge and extract tools run entirely in your browser." },
      { question: "Can I use these for my company?", answer: "Yes. Commercial use of tool outputs is permitted." },
      { question: "Are Ranburg business tools free?", answer: "Yes. All business tools on Ranburg are free to use with no signup required." },
    ],
  },
  {
    slug: "calculators",
    label: "Calculators",
    headline: "Free Online Calculators",
    description:
      "SIP, SWP, EMI, GST, age, currency, and SaaS metric calculators — accurate, instant, and free.",
    intro: `Ranburg calculators help individuals and businesses model financial scenarios, tax amounts, ages, and operational metrics in seconds. From mutual fund SIP projections and loan EMI breakdowns to India GST splits and live currency conversion, each calculator combines intuitive sliders and inputs with clear result cards and optional advanced settings like inflation adjustment.

Every calculator page documents the formula used, step-by-step instructions, benefits, common use cases, and FAQs — so you learn the math behind the numbers while getting instant answers. Charts and breakdowns appear where they add clarity, such as principal versus interest over loan tenure or corpus depletion in systematic withdrawal plans.

Calculators are optimized for mobile use, making them easy to reference in meetings, on calls with clients, or while comparison shopping for loans and investments. Results are indicative estimates; always consult qualified professionals for tax, legal, and investment decisions.

Browse related business and developer tools for PDF utilities, unit conversion, and Salesforce governor limit planning. New calculators are added based on organic search demand and user requests.`,
    icon: "Calculator",
    gradient: "from-cyan-500 to-blue-500",
    keywords: ["online calculator", "SIP calculator", "EMI calculator", "GST calculator"],
    relatedSlugs: ["business", "generators", "developer"],
    faq: [
      { question: "Are Ranburg calculators free?", answer: "Yes. All calculators are free with no account required." },
      { question: "Is financial output guaranteed?", answer: "No. Calculators provide estimates based on your inputs. Past performance does not guarantee future returns." },
      { question: "Which calculators support India?", answer: "GST, SIP/SWP (INR formatting), and EMI calculators are optimized for Indian users." },
      { question: "Can I share calculator results?", answer: "Yes. Screenshot or copy results freely." },
      { question: "How do live currency rates work?", answer: "The currency converter fetches ECB reference rates via the Frankfurter API on business days." },
    ],
  },
  {
    slug: "generators",
    label: "Generators",
    headline: "Free Online Generators",
    description:
      "UUID, password, QR code, Lorem Ipsum, Salesforce formula, and code generators — create output instantly.",
    intro: `Generator tools on Ranburg.com produce ready-to-use output in one click: cryptographically secure UUIDs, strong passwords, QR codes for URLs and WiFi, Lorem Ipsum placeholder text, CSS glassmorphism snippets, and Salesforce formulas, SOQL, Apex tests, and validation rules. Generators eliminate boilerplate so you ship faster.

Security-sensitive generators use crypto.getRandomValues() for randomness. Password and UUID tools never transmit secrets to our servers. QR codes render to canvas for PNG download. Salesforce generators follow platform syntax conventions documented on each page with copy-ready output.

Whether you need a quick QR code for a marketing campaign, bulk UUIDs for database seeding, or a validation rule template for a Salesforce sandbox, Ranburg generators deliver consistent quality with SEO-rich documentation below each tool. Related developer and calculator categories offer complementary utilities for formatting, testing, and financial modeling.

Explore the full catalog via search or category navigation. Generators are free, mobile-responsive, and updated as platforms evolve.`,
    icon: "Sparkles",
    gradient: "from-pink-500 to-rose-500",
    keywords: ["generator tools", "UUID generator", "QR code generator", "password generator"],
    relatedSlugs: ["developer", "text", "calculators"],
    faq: [
      { question: "Are generated passwords secure?", answer: "Yes. Passwords use crypto.getRandomValues() and are never stored or transmitted." },
      { question: "Can I generate bulk UUIDs?", answer: "Yes. The UUID generator supports up to 100 IDs per batch." },
      { question: "Do QR codes expire?", answer: "Static QR codes encode your data directly and work indefinitely." },
      { question: "Are Salesforce generators production-ready?", answer: "Outputs are starting points. Always review generated Apex, SOQL, and rules in a sandbox before deployment." },
      { question: "Are generators free?", answer: "Yes. Every generator on Ranburg.com is free." },
    ],
  },
];

export function isSeoCategorySlug(slug: string): slug is SeoCategorySlug {
  return (SEO_CATEGORY_SLUGS as readonly string[]).includes(slug);
}

export function getSeoCategoryHub(slug: string): SeoCategoryHub | undefined {
  return SEO_CATEGORY_HUBS.find((c) => c.slug === slug);
}

export function getToolsForSeoCategory(slug: SeoCategorySlug): ToolConfig[] {
  return TOOLS_CONFIG.filter((t) => TOOL_SEO_CATEGORY_MAP[t.slug]?.includes(slug));
}

export function getPrimarySeoCategoryForTool(toolSlug: string): SeoCategoryHub | undefined {
  if (getStudentTool(toolSlug)) return getSeoCategoryHub("calculators");
  const slugs = TOOL_SEO_CATEGORY_MAP[toolSlug];
  if (!slugs?.length) {
    const tool = TOOLS_CONFIG.find((t) => t.slug === toolSlug);
    if (!tool) return undefined;
    const fallback: Record<string, SeoCategorySlug> = {
      financial: "calculators",
      developer: "developer",
      salesforce: "developer",
      design: "seo",
      productivity: "business",
    };
    return getSeoCategoryHub(fallback[tool.category] ?? "developer");
  }
  return getSeoCategoryHub(slugs[0]);
}
