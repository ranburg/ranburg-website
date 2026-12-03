import { creditAverage, fourPointFromPercent, letterFromPercent, tenPointFromPercent } from "./helpers";
import { fmt, n, num, type StudentTool } from "./types";

function grades(count: number, max: number, filled = 3): StudentTool["fields"] {
  const fields: StudentTool["fields"] = [];
  for (let i = 1; i <= count; i += 1) {
    fields.push(num(`g${i}`, `Subject ${i} grade`, i <= filled ? 8 : 0, "", 0, max, 0.1));
    fields.push(num(`c${i}`, `Subject ${i} credits`, i <= filled ? 4 : 0, "cr", 0, 12, 1));
  }
  return fields;
}

export const MARKS_TOOLS: StudentTool[] = [
  {
    slug: "sgpa-calculator",
    title: "SGPA Calculator",
    subject: "Marks",
    category: "productivity",
    summary: "Semester grade point average from grade points and credits. A subject with 0 credits is ignored.",
    formula: "SGPA = Σ(grade point × credits) / Σ credits.",
    example: "9×4, 8×3 and 7×3 is (36+24+21) / 10 = 8.10.",
    fields: grades(6, 10),
    solve(input) {
      const { average, credits } = creditAverage(input, 6);
      return [
        { label: "SGPA", value: fmt(average, 2) },
        { label: "Credits counted", value: fmt(credits, 0) },
      ];
    },
  },
  {
    slug: "cgpa-from-sgpa",
    title: "CGPA from SGPA",
    subject: "Marks",
    category: "productivity",
    summary: "Combines up to eight semesters. A semester with 0 credits is left out, so you can fill only the semesters you have finished.",
    formula: "CGPA = Σ(SGPA × semester credits) / Σ semester credits.",
    example: "8.2 for 22 credits and 7.6 for 24 credits is (180.4 + 182.4) / 46 = 7.89.",
    fields: Array.from({ length: 8 }, (_, index) => {
      const i = index + 1;
      return [
        num(`g${i}`, `Semester ${i} SGPA`, i <= 2 ? 8 : 0, "", 0, 10, 0.01),
        num(`c${i}`, `Semester ${i} credits`, i <= 2 ? 22 : 0, "cr", 0, 40, 1),
      ];
    }).flat(),
    solve(input) {
      const { average, credits } = creditAverage(input, 8);
      return [
        { label: "CGPA", value: fmt(average, 2) },
        { label: "Credits counted", value: fmt(credits, 0) },
      ];
    },
  },
  {
    slug: "ten-point-grade",
    title: "Marks to 10-Point Grade",
    subject: "Marks",
    category: "productivity",
    summary: "Turns a percentage into a 10-point grade using a published band: 90–100 is 10, then one point down each 10 marks until 33.",
    formula: "90+ = 10, 80–89 = 9, 70–79 = 8, 60–69 = 7, 50–59 = 6, 40–49 = 5, 33–39 = 4, below 33 = 0.",
    example: "76% sits in the 70–79 band, so the grade point is 8.",
    fields: [num("marks", "Marks scored", 76, "", 0, 1000, 0.5), num("max", "Maximum marks", 100, "", 1, 1000, 1)],
    solve(input) {
      const percent = (n(input, "marks") / n(input, "max")) * 100;
      return [
        { label: "Percentage", value: `${fmt(percent, 1)}%` },
        { label: "10-point grade", value: fmt(tenPointFromPercent(percent), 0) },
      ];
    },
  },
  {
    slug: "four-point-gpa",
    title: "Percentage to 4.0 GPA",
    subject: "Marks",
    category: "productivity",
    summary: "Maps a percentage onto a 4.0 scale with a fixed band. It is not a US transcript conversion, which depends on the college.",
    formula: "90+ = 4.0, 80–89 = 3.0, 70–79 = 2.0, 60–69 = 1.0, below 60 = 0.",
    example: "84% maps to 3.0 on this band.",
    fields: [num("percent", "Percentage", 84, "%", 0, 100, 0.1)],
    solve(input) {
      const percent = n(input, "percent");
      return [
        { label: "4.0 grade", value: fmt(fourPointFromPercent(percent), 1) },
        { label: "Letter", value: letterFromPercent(percent) },
      ];
    },
  },
  {
    slug: "credit-weighted-gpa",
    title: "Credit-Weighted GPA",
    subject: "Marks",
    category: "productivity",
    summary: "Averages grade points on a 4.0 scale when courses have different credits. A 2-credit lab does not count the same as a 4-credit paper.",
    formula: "GPA = Σ(grade point × credits) / Σ credits. Use 0 credits to skip a row.",
    example: "4.0×4, 3.0×3 and 2.0×2 is (16+9+4) / 9 = 3.22.",
    fields: grades(6, 4, 3).map((field, index) => (field.kind === "number" && field.key.startsWith("g") && index < 6 ? { ...field, value: index === 0 ? 4 : index === 2 ? 3 : 2 } : field)),
    solve(input) {
      const { average, credits } = creditAverage(input, 6);
      return [
        { label: "GPA", value: fmt(average, 2) },
        { label: "Credits counted", value: fmt(credits, 0) },
      ];
    },
  },
  {
    slug: "marks-to-grade",
    title: "Marks to Letter Grade",
    subject: "Marks",
    category: "productivity",
    summary: "Converts marks out of a maximum into a percentage and a letter. The letters are the bands printed under the result, not a hidden college table.",
    formula: "Percentage = marks / maximum × 100. Letters: A+ 90, A 80, B 70, C 60, D 50, E 40, else F.",
    example: "64 out of 80 is 80%, which is an A on this band.",
    fields: [num("marks", "Marks scored", 64, "", 0, 500, 0.5), num("max", "Maximum", 80, "", 1, 500, 1)],
    solve(input) {
      const percent = (n(input, "marks") / n(input, "max")) * 100;
      return [
        { label: "Percentage", value: `${fmt(percent, 1)}%` },
        { label: "Letter", value: letterFromPercent(percent) },
      ];
    },
  },
  {
    slug: "final-score-needed",
    title: "Score Needed on the Final",
    subject: "Marks",
    category: "productivity",
    summary: "Tells you the final-exam percentage required to land on a target course score, given what you already have and how much the final is worth.",
    formula: "Needed = (target − current × (1 − final weight)) / final weight. Weight is a fraction of the course, not of the final paper.",
    example: "You hold 74% and the final is 40% of the course. For an 80% course score you need (80 − 74×0.6) / 0.4 = 89%.",
    fields: [
      num("current", "Score so far", 74, "%", 0, 100, 0.1),
      num("weight", "Final's share of the course", 40, "%", 1, 100, 1),
      num("target", "Target course score", 80, "%", 0, 100, 0.1),
    ],
    solve(input) {
      const weight = n(input, "weight") / 100;
      const needed = (n(input, "target") - n(input, "current") * (1 - weight)) / weight;
      return [
        { label: "Needed on the final", value: `${fmt(needed, 1)}%` },
        { label: "Can you still reach it?", value: needed <= 100 ? "Yes, if the final is out of 100" : "Not unless the target or weight changes" },
      ];
    },
  },
  {
    slug: "weighted-assignment-grade",
    title: "Weighted Assignment Grade",
    subject: "Marks",
    category: "productivity",
    summary: "Three scored pieces with their own weights. Weights do not have to add to 100; the result is weighted by the weights you type.",
    formula: "Grade = Σ(score × weight) / Σ weight.",
    example: "18/20 coursework at weight 30, 42/50 midterm at weight 30, and 70/100 final at weight 40.",
    fields: [
      num("s1", "Piece 1 score", 18, "", 0, 500, 0.5),
      num("m1", "Piece 1 maximum", 20, "", 1, 500, 1),
      num("w1", "Piece 1 weight", 30, "", 0, 100, 1),
      num("s2", "Piece 2 score", 42, "", 0, 500, 0.5),
      num("m2", "Piece 2 maximum", 50, "", 1, 500, 1),
      num("w2", "Piece 2 weight", 30, "", 0, 100, 1),
      num("s3", "Piece 3 score", 70, "", 0, 500, 0.5),
      num("m3", "Piece 3 maximum", 100, "", 1, 500, 1),
      num("w3", "Piece 3 weight", 40, "", 0, 100, 1),
    ],
    solve(input) {
      let acc = 0;
      let weight = 0;
      for (let i = 1; i <= 3; i += 1) {
        const w = n(input, `w${i}`);
        const pct = (n(input, `s${i}`) / n(input, `m${i}`)) * 100;
        if (w > 0 && Number.isFinite(pct)) {
          acc += pct * w;
          weight += w;
        }
      }
      return [{ label: "Course percentage", value: `${fmt(weight ? acc / weight : NaN, 1)}%` }];
    },
  },
  {
    slug: "internal-end-term-split",
    title: "Internal and End-Term Split",
    subject: "Marks",
    category: "productivity",
    summary: "Mixes internal assessment and the end-term paper when they are marked out of different totals and then weighted.",
    formula: "Course % = internal% × internal weight + end-term% × (1 − internal weight).",
    example: "28/40 internal (weight 25%) and 52/80 end-term becomes 70% × 0.25 + 65% × 0.75 = 66.25%.",
    fields: [
      num("internal", "Internal marks", 28, "", 0, 200, 0.5),
      num("internalMax", "Internal maximum", 40, "", 1, 200, 1),
      num("end", "End-term marks", 52, "", 0, 300, 0.5),
      num("endMax", "End-term maximum", 80, "", 1, 300, 1),
      num("internalWeight", "Internal weight", 25, "%", 0, 100, 1),
    ],
    solve(input) {
      const iw = n(input, "internalWeight") / 100;
      const internalPct = (n(input, "internal") / n(input, "internalMax")) * 100;
      const endPct = (n(input, "end") / n(input, "endMax")) * 100;
      const course = internalPct * iw + endPct * (1 - iw);
      return [
        { label: "Course percentage", value: `${fmt(course, 1)}%` },
        { label: "Internal", value: `${fmt(internalPct, 1)}%` },
        { label: "End-term", value: `${fmt(endPct, 1)}%` },
      ];
    },
  },
  {
    slug: "cbse-best-of-five",
    title: "Best of Five Percentage",
    subject: "Marks",
    category: "productivity",
    summary: "Drops the lowest of six subject percentages and averages the other five. Use it when your board counts the best five.",
    formula: "Percentage = (sum of the five highest subject percentages) / 5.",
    example: "92, 88, 81, 76, 74 and 61. Drop 61. The five that remain average 82.2%.",
    fields: [1, 2, 3, 4, 5, 6].map((i) => num(`m${i}`, `Subject ${i} %`, [92, 88, 81, 76, 74, 61][i - 1], "%", 0, 100, 0.1)),
    solve(input) {
      const marks = [1, 2, 3, 4, 5, 6].map((i) => n(input, `m${i}`)).filter((value) => Number.isFinite(value));
      const sorted = [...marks].sort((a, b) => b - a).slice(0, 5);
      const avg = sorted.reduce((sum, value) => sum + value, 0) / (sorted.length || NaN);
      return [
        { label: "Best-five percentage", value: `${fmt(avg, 1)}%` },
        { label: "Dropped", value: marks.length > 5 ? `${fmt(Math.min(...marks), 1)}%` : "—" },
      ];
    },
  },
  {
    slug: "pass-mark-check",
    title: "Pass Mark Check",
    subject: "Marks",
    category: "productivity",
    summary: "Compares your score with the pass mark and shows how many marks you cleared it by, or how many you are short.",
    formula: "Gap = score − pass mark. Positive means you passed.",
    example: "A pass mark of 40 and a score of 37 means you are 3 marks short.",
    fields: [num("score", "Your score", 37, "", 0, 500, 0.5), num("pass", "Pass mark", 40, "", 0, 500, 0.5)],
    solve(input) {
      const gap = n(input, "score") - n(input, "pass");
      return [
        { label: gap >= 0 ? "Above the pass mark" : "Short by", value: fmt(Math.abs(gap), 1) },
        { label: "Result", value: gap >= 0 ? "Pass" : "Below the pass mark" },
      ];
    },
  },
  {
    slug: "grace-mark-check",
    title: "Grace Mark Check",
    subject: "Marks",
    category: "productivity",
    summary: "Checks whether a published grace allowance would lift you to the pass mark. It does not grant grace; it only does the arithmetic.",
    formula: "Grace needed = pass mark − score. You are inside the rule only when that number is between 0 and the maximum grace.",
    example: "Score 36, pass 40, maximum grace 5. You need 4, which is inside the allowance.",
    fields: [
      num("score", "Your score", 36, "", 0, 500, 0.5),
      num("pass", "Pass mark", 40, "", 0, 500, 0.5),
      num("grace", "Maximum grace allowed", 5, "", 0, 20, 1),
    ],
    solve(input) {
      const needed = n(input, "pass") - n(input, "score");
      const grace = n(input, "grace");
      let status = "Already at or above the pass mark";
      if (needed > 0 && needed <= grace) status = "Inside the grace allowance";
      if (needed > grace) status = "Grace is not enough";
      return [
        { label: "Grace needed", value: fmt(Math.max(0, needed), 1) },
        { label: "Status", value: status },
      ];
    },
  },
  {
    slug: "backlog-cgpa-impact",
    title: "Backlog and CGPA",
    subject: "Marks",
    category: "productivity",
    summary: "Shows the CGPA after a backlog paper is rewritten at a new grade point. Old credits stay; the backlog credits move from the old grade to the new one.",
    formula: "New CGPA = (current CGPA × credits − old grade × backlog credits + new grade × backlog credits) / credits.",
    example: "CGPA 7.2 over 120 credits. A 4-credit paper moves from 0 to 8. New total points rise by 32, so CGPA becomes 7.47.",
    fields: [
      num("cgpa", "Current CGPA", 7.2, "", 0, 10, 0.01),
      num("credits", "Credits already counted", 120, "cr", 1, 400, 1),
      num("backlog", "Backlog credits", 4, "cr", 0, 20, 1),
      num("oldGrade", "Grade point currently on record", 0, "", 0, 10, 0.1),
      num("newGrade", "Grade point after the rewrite", 8, "", 0, 10, 0.1),
    ],
    solve(input) {
      const credits = n(input, "credits");
      const points = n(input, "cgpa") * credits - n(input, "oldGrade") * n(input, "backlog") + n(input, "newGrade") * n(input, "backlog");
      return [{ label: "CGPA after the rewrite", value: fmt(points / credits, 2) }];
    },
  },
  {
    slug: "target-cgpa-planner",
    title: "Target CGPA Planner",
    subject: "Marks",
    category: "productivity",
    summary: "The grade point average you still need, over the credits you have left, to finish on a target CGPA.",
    formula: "Required = (target × total credits − current CGPA × credits done) / credits left.",
    example: "CGPA 7.4 over 80 credits, 40 credits left, target 8.0. You need (8×120 − 7.4×80) / 40 = 9.2.",
    fields: [
      num("current", "Current CGPA", 7.4, "", 0, 10, 0.01),
      num("done", "Credits completed", 80, "cr", 0, 300, 1),
      num("left", "Credits remaining", 40, "cr", 1, 200, 1),
      num("target", "Target CGPA", 8, "", 0, 10, 0.01),
    ],
    solve(input) {
      const total = n(input, "done") + n(input, "left");
      const required = (n(input, "target") * total - n(input, "current") * n(input, "done")) / n(input, "left");
      return [
        { label: "GPA needed from here", value: fmt(required, 2) },
        { label: "Possible on a 10-point scale?", value: required <= 10 ? "Yes" : "The target is above a perfect remaining score" },
      ];
    },
  },
  {
    slug: "attendance-percentage",
    title: "Attendance Percentage",
    subject: "Marks",
    category: "productivity",
    summary: "Attended classes divided by classes held. This is the figure most colleges compare with a 75% rule.",
    formula: "Attendance % = attended / held × 100.",
    example: "42 attended out of 50 held is 84%.",
    fields: [num("attended", "Classes attended", 42, "", 0, 500, 1), num("held", "Classes held", 50, "", 1, 500, 1)],
    solve(input) {
      const pct = (n(input, "attended") / n(input, "held")) * 100;
      return [
        { label: "Attendance", value: `${fmt(pct, 1)}%` },
        { label: "Against a 75% rule", value: pct >= 75 ? "At or above 75%" : "Below 75%" },
      ];
    },
  },
  {
    slug: "classes-you-can-miss",
    title: "Classes You Can Still Miss",
    subject: "Marks",
    category: "productivity",
    summary: "How many of the remaining classes you can skip and still finish the subject at the minimum attendance.",
    formula: "Misses allowed = floor( (attended + remaining − minimum × (held so far + remaining)) ). Count only whole classes.",
    example: "Held 40, attended 34, 10 classes left, minimum 75%. You can miss 2 of those 10 and still finish at 76%.",
    fields: [
      num("held", "Classes already held", 40, "", 0, 400, 1),
      num("attended", "Classes already attended", 34, "", 0, 400, 1),
      num("left", "Classes still to happen", 10, "", 0, 200, 1),
      num("min", "Minimum attendance", 75, "%", 1, 100, 1),
    ],
    solve(input) {
      const held = n(input, "held");
      const attended = n(input, "attended");
      const left = n(input, "left");
      const min = n(input, "min") / 100;
      const total = held + left;
      const mustAttend = Math.ceil(min * total - 1e-9);
      const stillNeed = Math.max(0, mustAttend - attended);
      const canMiss = Math.max(0, Math.floor(left - stillNeed));
      return [
        { label: "Classes you can miss", value: fmt(canMiss, 0) },
        { label: "Classes you must still attend", value: fmt(Math.min(left, stillNeed), 0) },
      ];
    },
  },
  {
    slug: "attendance-fine",
    title: "Attendance Fine",
    subject: "Marks",
    category: "productivity",
    summary: "A straight fine for classes below the rule. It multiplies the shortfall by the fine your college prints, nothing else.",
    formula: "Fine = max(0, required classes − attended) × fine per class.",
    example: "50 classes, 75% rule means 38 required. Attend 34 and the shortfall is 4. At ₹50 a class the fine is ₹200.",
    fields: [
      num("held", "Classes held", 50, "", 1, 400, 1),
      num("attended", "Classes attended", 34, "", 0, 400, 1),
      num("min", "Minimum attendance", 75, "%", 1, 100, 1),
      num("fine", "Fine per missed class", 50, "₹", 0, 5000, 1),
    ],
    solve(input) {
      const required = Math.ceil((n(input, "min") / 100) * n(input, "held") - 1e-9);
      const short = Math.max(0, required - n(input, "attended"));
      return [
        { label: "Classes short", value: fmt(short, 0) },
        { label: "Fine", value: `₹${fmt(short * n(input, "fine"), 0)}` },
      ];
    },
  },
  {
    slug: "lab-theory-weight",
    title: "Lab and Theory Weight",
    subject: "Marks",
    category: "productivity",
    summary: "Combines a lab percentage and a theory percentage with the lab's share of the subject.",
    formula: "Subject % = lab% × lab weight + theory% × (1 − lab weight).",
    example: "Lab 86% at 30% weight and theory 71% gives 86×0.3 + 71×0.7 = 75.5%.",
    fields: [
      num("lab", "Lab percentage", 86, "%", 0, 100, 0.1),
      num("theory", "Theory percentage", 71, "%", 0, 100, 0.1),
      num("labWeight", "Lab weight", 30, "%", 0, 100, 1),
    ],
    solve(input) {
      const w = n(input, "labWeight") / 100;
      const score = n(input, "lab") * w + n(input, "theory") * (1 - w);
      return [{ label: "Subject percentage", value: `${fmt(score, 1)}%` }];
    },
  },
  {
    slug: "credits-to-study-hours",
    title: "Credits to Study Hours",
    subject: "Marks",
    category: "productivity",
    summary: "A planning estimate: each credit stands for a number of study hours a week, including class. Change the hours-per-credit to match your department.",
    formula: "Weekly hours = credits × hours per credit.",
    example: "18 credits at 3 hours each is 54 hours a week of class plus study.",
    fields: [num("credits", "Credits this semester", 18, "cr", 0, 40, 1), num("hours", "Hours per credit", 3, "h", 0.5, 8, 0.5)],
    solve(input) {
      const weekly = n(input, "credits") * n(input, "hours");
      return [
        { label: "Hours per week", value: fmt(weekly, 1) },
        { label: "Hours in a 15-week term", value: fmt(weekly * 15, 0) },
      ];
    },
  },
  {
    slug: "semester-grade-planner",
    title: "Semester Grade Planner",
    subject: "Marks",
    category: "productivity",
    summary: "Grade points you still need this semester after the papers you have already sat.",
    formula: "Points still needed = target SGPA × total credits − points already earned. Divide by credits left for the average you need.",
    example: "Target 8.0 over 20 credits. You have 48 points from 6 credits. You need 112 more points over 14 credits, an average of 8.0.",
    fields: [
      num("target", "Target SGPA", 8, "", 0, 10, 0.1),
      num("total", "Total semester credits", 20, "cr", 1, 40, 1),
      num("earned", "Grade points already earned", 48, "", 0, 400, 0.1),
      num("done", "Credits already completed", 6, "cr", 0, 40, 1),
    ],
    solve(input) {
      const left = n(input, "total") - n(input, "done");
      const needed = n(input, "target") * n(input, "total") - n(input, "earned");
      return [
        { label: "Grade points still needed", value: fmt(needed, 1) },
        { label: "Average on the remaining credits", value: fmt(left > 0 ? needed / left : NaN, 2) },
      ];
    },
  },
];
