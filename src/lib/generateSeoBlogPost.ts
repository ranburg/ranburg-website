import type { BlogPost, BlogSection, BlogFaq } from "./blogTypes";
import type { SeoBlogTopic } from "./seoBlogTopics";
import { answerForTopic } from "./blogUniqueAnswers";

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function readTimeFromSections(sections: BlogSection[]): string {
  const words = sections.reduce((n, s) => n + wordCount(s.text), 0);
  const mins = Math.max(1, Math.ceil(words / 220));
  return `${mins} min`;
}

function metaDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 160) return clean;
  return `${clean.slice(0, 157).replace(/\s+\S*$/, "")}…`;
}

export function generateSeoBlogPost(topic: SeoBlogTopic, dateIndex: number): BlogPost {
  const primaryTool = topic.tools[0];
  const paragraphs = answerForTopic(topic.slug);

  const sections: BlogSection[] = paragraphs.map((text, index) =>
    index === 0
      ? [
          { type: "h2" as const, text: topic.title.replace(/\?$/, "") },
          { type: "p" as const, text },
        ]
      : [{ type: "p" as const, text }]
  ).flat();

  const faq: BlogFaq[] = [
    {
      question: topic.title,
      answer: paragraphs[paragraphs.length - 1],
    },
  ];

  const baseDate = new Date("2026-01-10T12:00:00Z");
  baseDate.setDate(baseDate.getDate() + dateIndex * 2);
  const date = baseDate.toISOString().split("T")[0];

  return {
    slug: topic.slug,
    title: topic.title,
    excerpt: paragraphs[0],
    date,
    readTime: readTimeFromSections(sections),
    category: topic.category,
    featuredToolSlug: primaryTool,
    seo: {
      title: `${topic.title} | Ranburg.com`,
      description: metaDescription(paragraphs[0]),
      keywords: [topic.keyword, topic.cluster],
    },
    sections,
    faq,
    relatedServices: [],
    relatedTools: topic.tools,
  };
}
