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

const HOW_TO: Record<string, string[]> = {
  Marks: ["Enter the marks or grade points from the sheet.", "Use 0 credits to skip a row you are not using.", "Read the result against the formula under the example."],
  Exams: ["Type the counts from the paper, not a guess about the rank.", "Change one number to see how the score moves.", "The note under the result says what the figure does not claim."],
  Maths: ["Fill every box the formula names.", "If a side or a value is the one you are solving for, leave it at 0 when the tool says so.", "Compare the result with the worked example before you trust a new number."],
  Statistics: ["Paste one number per line unless the label asks for pairs.", "The result names whether it used a sample formula.", "A class place is only a place inside the list you pasted."],
  Science: ["Keep the units in the labels. Kelvin is not Celsius.", "Leave the unknown as 0 only when the tool says it solves for a missing value.", "The example uses the same formula as the result."],
  Writing: ["Paste your own draft or list.", "The tool counts or formats. It does not rewrite the argument.", "Check a citation against your department's sheet before you submit it."],
  Campus: ["Use the amounts on the bill, the offer, or the timetable.", "A result in rupees is arithmetic, not advice to borrow or spend.", "Change one cost to see what the month does."],
  "Computer science": ["Enter bits as 0 and 1 when the label says bits.", "Binary answers are there so you can mark your own working.", "A host count is IPv4 arithmetic, not a network you should reconfigure."],
  Design: ["Type the size in the unit printed on the field.", "Contrast uses the colours you type, not a guess about the brand.", "Round the pixels the way your export dialog does."],
  Health: ["This is a worksheet figure, not a diagnosis or a diet.", "The equation in the note is the one the result uses.", "Change the rate if your brief gives a different one."],
};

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
    keywords: [tool.title.toLowerCase(), `${tool.subject.toLowerCase()} calculator`, "student calculator"],
    howToUse: HOW_TO[tool.subject] ?? HOW_TO.Maths,
    formula: tool.formula,
    faq: [
      { question: `What does the ${tool.title} calculate?`, answer: tool.summary },
      { question: "Is the number stored?", answer: "No. The calculation runs in the browser on this page." },
      { question: "What if my college uses a different rule?", answer: tool.example },
    ],
  }),
);
