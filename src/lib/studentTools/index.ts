import { makeTool } from "../extendedTools/makeTool";
import type { ToolConfig } from "../toolsConfig";
import { CAMPUS_TOOLS } from "./toolsCampus";
import { EXAM_TOOLS } from "./toolsExams";
import { MARKS_TOOLS } from "./toolsMarks";
import { MATH_TOOLS } from "./toolsMath";
import { STATS_SCIENCE_TOOLS } from "./toolsStatsScience";
import { TECH_TOOLS } from "./toolsTech";
import type { StudentTool } from "./types";

export const STUDENT_TOOLS: StudentTool[] = [
  ...MARKS_TOOLS,
  ...EXAM_TOOLS,
  ...MATH_TOOLS,
  ...STATS_SCIENCE_TOOLS,
  ...CAMPUS_TOOLS,
  ...TECH_TOOLS,
];

const BY_SLUG = new Map(STUDENT_TOOLS.map((tool) => [tool.slug, tool]));

export function getStudentTool(slug: string): StudentTool | undefined {
  return BY_SLUG.get(slug);
}

export const STUDENT_TOOL_CONFIGS: ToolConfig[] = STUDENT_TOOLS.map((tool) =>
  makeTool({
    slug: tool.slug,
    title: tool.title,
    shortDescription: tool.summary,
    category: tool.category,
    icon: "Calculator",
    gradient:
      tool.subject === "Design"
        ? "from-fuchsia-400 to-pink-500"
        : tool.subject === "Science"
          ? "from-emerald-400 to-teal-500"
          : tool.subject === "Computer science"
            ? "from-cyan-400 to-blue-600"
            : "from-orange-400 to-rose-500",
    badge: tool.subject,
    keywords: [tool.title.toLowerCase(), `${tool.subject.toLowerCase()} calculator`],
    howToUse: [`Type ${tool.fields.map((field) => field.label).join(", ")}.`],
    formula: tool.formula,
    faq: [
      { question: `What does the ${tool.title} calculate?`, answer: tool.summary },
      { question: "Is the number stored?", answer: "No. The calculation runs in the browser on this page." },
      { question: "What if my college uses a different rule?", answer: tool.example },
    ],
  }),
);
