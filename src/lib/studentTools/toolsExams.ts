import { fmt, n, num, type StudentTool } from "./types";
import { numbersIn } from "./helpers";

export const EXAM_TOOLS: StudentTool[] = [
  {
    slug: "negative-marking-score",
    title: "Negative Marking Score",
    subject: "Exams",
    category: "productivity",
    summary: "Score when a right answer gains marks and a wrong answer loses a fraction of them. Unattempted questions add nothing.",
    formula: "Score = right × marks per right − wrong × penalty.",
    example: "40 right at +4 and 12 wrong at −1 is 160 − 12 = 148.",
    fields: [
      num("right", "Right answers", 40, "", 0, 300, 1),
      num("wrong", "Wrong answers", 12, "", 0, 300, 1),
      num("plus", "Marks for a right answer", 4, "", 0, 20, 0.25),
      num("minus", "Marks lost for a wrong answer", 1, "", 0, 10, 0.25),
    ],
    solve(input) {
      const score = n(input, "right") * n(input, "plus") - n(input, "wrong") * n(input, "minus");
      const max = (n(input, "right") + n(input, "wrong")) * n(input, "plus");
      return [
        { label: "Score", value: fmt(score, 2) },
        { label: "If those wrong answers had been skipped", value: fmt(n(input, "right") * n(input, "plus"), 2) },
        { label: "Share of the marks those attempts could have scored", value: max ? `${fmt((score / max) * 100, 1)}%` : "—" },
      ];
    },
  },
  {
    slug: "right-minus-wrong",
    title: "Right Minus Wrong",
    subject: "Exams",
    category: "productivity",
    summary: "A one-mark paper where every wrong answer cancels one right answer. Blank answers are not in the count.",
    formula: "Score = right − wrong.",
    example: "55 right and 18 wrong is 37.",
    fields: [num("right", "Right", 55, "", 0, 400, 1), num("wrong", "Wrong", 18, "", 0, 400, 1)],
    solve(input) {
      return [{ label: "Score", value: fmt(n(input, "right") - n(input, "wrong"), 0) }];
    },
  },
  {
    slug: "omr-score",
    title: "OMR Sheet Score",
    subject: "Exams",
    category: "productivity",
    summary: "Counts an OMR attempt: questions on the sheet, answers marked, and how many of the marked ones were wrong.",
    formula: "Right = marked − wrong. Score = right × plus − wrong × penalty. Blank = questions − marked.",
    example: "100 questions, 70 marked, 15 of those wrong, +1 / −0.25. Right = 55. Score = 55 − 3.75 = 51.25.",
    fields: [
      num("questions", "Questions on the sheet", 100, "", 1, 400, 1),
      num("marked", "Bubbles filled", 70, "", 0, 400, 1),
      num("wrong", "Wrong among the filled bubbles", 15, "", 0, 400, 1),
      num("plus", "Marks for a right bubble", 1, "", 0, 10, 0.25),
      num("penalty", "Penalty for a wrong bubble", 0.25, "", 0, 5, 0.25),
    ],
    solve(input) {
      const right = n(input, "marked") - n(input, "wrong");
      const blank = n(input, "questions") - n(input, "marked");
      const score = right * n(input, "plus") - n(input, "wrong") * n(input, "penalty");
      return [
        { label: "Score", value: fmt(score, 2) },
        { label: "Right / blank", value: `${fmt(right, 0)} right, ${fmt(blank, 0)} blank` },
      ];
    },
  },
  {
    slug: "time-per-question",
    title: "Time per Question",
    subject: "Exams",
    category: "productivity",
    summary: "Splits a paper's minutes across its questions, then shows how many minutes your plan leaves for revision.",
    formula: "Seconds per question = paper minutes × 60 / questions. Revision = paper minutes − questions × seconds you plan to spend / 60.",
    example: "180 minutes and 90 questions is 2 minutes each. If you spend 90 seconds, 45 minutes remain.",
    fields: [
      num("minutes", "Paper length", 180, "min", 1, 400, 1),
      num("questions", "Questions", 90, "", 1, 400, 1),
      num("plan", "Seconds you plan to spend", 90, "s", 1, 600, 1),
    ],
    solve(input) {
      const each = (n(input, "minutes") * 60) / n(input, "questions");
      const revision = n(input, "minutes") - (n(input, "questions") * n(input, "plan")) / 60;
      return [
        { label: "If you share time equally", value: `${fmt(each, 0)} seconds` },
        { label: "Minutes left if you keep your plan", value: fmt(revision, 1) },
      ];
    },
  },
  {
    slug: "mock-test-average",
    title: "Mock Test Average",
    subject: "Exams",
    category: "productivity",
    summary: "Mean of the mock scores you paste, one number per line. The highest and lowest are shown so one outlier does not hide.",
    formula: "Average = sum of scores / number of mocks.",
    example: "142, 156, 149 and 161 average 152.",
    fields: [{ kind: "text", key: "scores", label: "Scores, one per line", value: "142\n156\n149\n161", rows: 6 }],
    solve(input) {
      const scores = numbersIn(String(input.scores ?? ""));
      const sum = scores.reduce((acc, value) => acc + value, 0);
      return [
        { label: "Average", value: fmt(scores.length ? sum / scores.length : NaN, 1) },
        { label: "Highest and lowest", value: scores.length ? `${fmt(Math.max(...scores), 1)} / ${fmt(Math.min(...scores), 1)}` : "—" },
        { label: "Mocks counted", value: fmt(scores.length, 0) },
      ];
    },
  },
  {
    slug: "accuracy-percentage",
    title: "Attempt Accuracy",
    subject: "Exams",
    category: "productivity",
    summary: "Of the questions you attempted, the share that were right. Skipped questions are not attempts.",
    formula: "Accuracy = right / (right + wrong) × 100.",
    example: "48 right and 12 wrong is 48/60 = 80% accuracy.",
    fields: [num("right", "Right", 48, "", 0, 400, 1), num("wrong", "Wrong", 12, "", 0, 400, 1)],
    solve(input) {
      const attempts = n(input, "right") + n(input, "wrong");
      return [{ label: "Accuracy", value: `${fmt(attempts ? (n(input, "right") / attempts) * 100 : NaN, 1)}%` }];
    },
  },
  {
    slug: "subject-score-gap",
    title: "Subject Score Gap",
    subject: "Exams",
    category: "productivity",
    summary: "The mark gap between two subjects on the same paper scale, and what share of the maximum that gap is.",
    formula: "Gap = subject A − subject B. Share = gap / maximum × 100.",
    example: "Physics 71 and chemistry 58 out of 100 is a 13 mark gap.",
    fields: [
      num("a", "Subject A", 71, "", 0, 500, 0.5),
      num("b", "Subject B", 58, "", 0, 500, 0.5),
      num("max", "Maximum", 100, "", 1, 500, 1),
    ],
    solve(input) {
      const gap = n(input, "a") - n(input, "b");
      return [
        { label: "A minus B", value: fmt(gap, 1) },
        { label: "As a share of the maximum", value: `${fmt((gap / n(input, "max")) * 100, 1)}%` },
      ];
    },
  },
  {
    slug: "chapter-completion",
    title: "Chapter Completion",
    subject: "Exams",
    category: "productivity",
    summary: "How much of a chapter list is finished, and how many chapters per remaining week that leaves.",
    formula: "Done % = finished / total × 100. Pace = chapters left / weeks left.",
    example: "14 of 22 chapters done, 4 weeks left. You are at 63.6%, with 2 chapters a week still to open.",
    fields: [
      num("done", "Chapters finished", 14, "", 0, 80, 1),
      num("total", "Chapters in the syllabus", 22, "", 1, 80, 1),
      num("weeks", "Weeks left", 4, "", 1, 52, 1),
    ],
    solve(input) {
      const left = n(input, "total") - n(input, "done");
      return [
        { label: "Finished", value: `${fmt((n(input, "done") / n(input, "total")) * 100, 1)}%` },
        { label: "Chapters per remaining week", value: fmt(left / n(input, "weeks"), 1) },
      ];
    },
  },
  {
    slug: "revision-cycle-planner",
    title: "Revision Cycle",
    subject: "Exams",
    category: "productivity",
    summary: "Dates for a second and third pass if you revise a topic after a set number of days. The count starts from today as day 0.",
    formula: "Next pass = today + gap. Third pass = today + 2 × gap.",
    example: "A 3-day gap means the next pass is in 3 days and the one after in 6.",
    fields: [num("gap", "Days between passes", 3, "days", 1, 30, 1), num("topics", "Topics in the cycle", 12, "", 1, 80, 1)],
    solve(input) {
      const gap = n(input, "gap");
      const perDay = n(input, "topics") / gap;
      return [
        { label: "Second pass", value: `In ${fmt(gap, 0)} days` },
        { label: "Third pass", value: `In ${fmt(gap * 2, 0)} days` },
        { label: "Topics per day to finish one pass in the gap", value: fmt(perDay, 1) },
      ];
    },
  },
  {
    slug: "exam-countdown",
    title: "Exam Countdown",
    subject: "Exams",
    category: "productivity",
    summary: "Days from today until an exam. Type the exam as year, month, and day. Month is 1 for January.",
    formula: "Days = difference between the exam date and today, rounded down.",
    example: "If today is 1 March and the exam is 21 March, 20 days remain.",
    fields: [num("year", "Year", 2026, "", 2024, 2035, 1), num("month", "Month", 3, "", 1, 12, 1), num("day", "Day", 21, "", 1, 31, 1)],
    solve(input) {
      const exam = new Date(n(input, "year"), n(input, "month") - 1, n(input, "day"));
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const days = Math.round((exam.getTime() - today.getTime()) / 86400000);
      return [
        { label: days >= 0 ? "Days until the exam" : "Days since that date", value: fmt(Math.abs(days), 0) },
        { label: "Weeks", value: fmt(Math.abs(days) / 7, 1) },
      ];
    },
  },
  {
    slug: "unit-test-to-board",
    title: "Unit Tests and the Board Paper",
    subject: "Exams",
    category: "productivity",
    summary: "Weights your unit-test average against a board-paper target. It does not predict a board result. It shows the board score those weights imply.",
    formula: "Combined = unit average × unit weight + board target × board weight.",
    example: "Unit average 68 at 20% weight and a board paper of 75 at 80% weight combine to 73.6.",
    fields: [
      num("units", "Unit-test average", 68, "%", 0, 100, 0.1),
      num("unitWeight", "Weight of unit tests", 20, "%", 0, 100, 1),
      num("board", "Board paper score", 75, "%", 0, 100, 0.1),
    ],
    solve(input) {
      const w = n(input, "unitWeight") / 100;
      const combined = n(input, "units") * w + n(input, "board") * (1 - w);
      return [{ label: "Weighted score", value: `${fmt(combined, 1)}%` }];
    },
  },
  {
    slug: "three-hour-attempt-plan",
    title: "Three-Hour Attempt Plan",
    subject: "Exams",
    category: "productivity",
    summary: "Splits a paper into reading time, section time, and a final check. You set the lengths; the tool adds them and shows what is left.",
    formula: "Left = paper minutes − reading − section A − section B − section C − checking.",
    example: "180 minutes with 10 to read, 40, 50 and 60 for three sections, and 15 to check, leaves 5 minutes.",
    fields: [
      num("paper", "Paper length", 180, "min", 30, 360, 1),
      num("read", "Reading time", 10, "min", 0, 60, 1),
      num("a", "Section A", 40, "min", 0, 180, 1),
      num("b", "Section B", 50, "min", 0, 180, 1),
      num("c", "Section C", 60, "min", 0, 180, 1),
      num("check", "Final check", 15, "min", 0, 60, 1),
    ],
    solve(input) {
      const used = n(input, "read") + n(input, "a") + n(input, "b") + n(input, "c") + n(input, "check");
      const left = n(input, "paper") - used;
      return [
        { label: "Minutes used by the plan", value: fmt(used, 0) },
        { label: "Minutes left", value: fmt(left, 0) },
      ];
    },
  },
];
