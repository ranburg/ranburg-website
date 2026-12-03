import { linesOf, numResult } from "./helpers";
import { fmt, n, num, s, text, type StudentTool } from "./types";

function words(value: string): string[] {
  return value.trim().split(/\s+/).filter(Boolean);
}

export const CAMPUS_TOOLS: StudentTool[] = [
  {
    slug: "apa-citation",
    title: "APA Author-Date Line",
    subject: "Writing",
    category: "productivity",
    summary: "Builds one reference line in author-date order: author, year, title, source. It does not italicise, because plain text has no italics.",
    formula: "Author. (Year). Title. Source.",
    example: "Sharma, A. (2024). Attendance rules. College handbook.",
    fields: [text("author", "Author", "Sharma, A.", "Surname, initial"), text("year", "Year", "2024"), text("title", "Title", "Attendance rules"), text("source", "Source", "College handbook")],
    solve: (i) => [{ label: "Reference", value: `${s(i, "author").trim()}. (${s(i, "year").trim()}). ${s(i, "title").trim()}. ${s(i, "source").trim()}.` }],
  },
  {
    slug: "mla-citation",
    title: "MLA Works-Cited Line",
    subject: "Writing",
    category: "productivity",
    summary: "One works-cited line: author, title, source, year. Add the page range yourself if the source is a chapter.",
    formula: "Author. Title. Source, year.",
    example: "Sharma, Anika. Attendance rules. College handbook, 2024.",
    fields: [text("author", "Author", "Sharma, Anika"), text("title", "Title", "Attendance rules"), text("source", "Container or publisher", "College handbook"), text("year", "Year", "2024")],
    solve: (i) => [{ label: "Works cited", value: `${s(i, "author").trim()}. ${s(i, "title").trim()}. ${s(i, "source").trim()}, ${s(i, "year").trim()}.` }],
  },
  {
    slug: "reference-sorter",
    title: "Reference List Sorter",
    subject: "Writing",
    category: "productivity",
    summary: "Sorts reference lines A to Z by the first word, which is what you want when the line starts with the author's surname.",
    formula: "Alphabetical order, ignoring case.",
    example: "A line starting with Bose sorts before a line starting with Sharma.",
    fields: [text("lines", "One reference per line", "Sharma, A. Attendance.\nBose, R. Labs.")],
    solve: (i) => [{ label: "Sorted", value: linesOf(s(i, "lines")).sort((a, b) => a.localeCompare(b)).join("\n") || "—" }],
  },
  {
    slug: "reading-time",
    title: "Reading Time",
    subject: "Writing",
    category: "productivity",
    summary: "Minutes to read a passage at the words-per-minute pace you type. Silent study is often near 200. Reading aloud is slower.",
    formula: "Minutes = words / pace.",
    example: "800 words at 200 words a minute is 4 minutes.",
    fields: [text("passage", "Paste the passage", "One two three four five."), num("pace", "Words per minute", 200, "wpm", 40, 600, 10)],
    solve: (i) => [numResult("Minutes", words(s(i, "passage")).length / n(i, "pace"), 1), { label: "Words", value: fmt(words(s(i, "passage")).length, 0) }],
  },
  {
    slug: "speech-length",
    title: "Speech Length",
    subject: "Writing",
    category: "productivity",
    summary: "How many words you can say in the minutes you have been given, at a speaking pace.",
    formula: "Words = minutes × words per minute.",
    example: "3 minutes at 130 words a minute is 390 words.",
    fields: [num("minutes", "Minutes", 3, "min", 0.5, 60, 0.5), num("pace", "Speaking pace", 130, "wpm", 80, 220, 5)],
    solve: (i) => [numResult("Words that fit", n(i, "minutes") * n(i, "pace"), 0)],
  },
  {
    slug: "essay-outline-count",
    title: "Essay Outline Counter",
    subject: "Writing",
    category: "productivity",
    summary: "Counts the headings in an outline and splits a word target across them, leaving 10% of the words for the introduction and 10% for the close.",
    formula: "Body words = target × 0.8. Words per heading = body words / headings.",
    example: "A 1000-word essay with 4 headings has about 200 words under each heading.",
    fields: [text("outline", "One heading per line", "Causes\nEffects\nExample\nResponse"), num("target", "Word target", 1000, "words", 100, 10000, 50)],
    solve(i) {
      const count = linesOf(s(i, "outline")).length;
      const each = count ? (n(i, "target") * 0.8) / count : NaN;
      return [{ label: "Headings", value: fmt(count, 0) }, numResult("Words under each heading", each, 0)];
    },
  },
  {
    slug: "flashcard-schedule",
    title: "Flashcard Review Dates",
    subject: "Writing",
    category: "productivity",
    summary: "Counts cards written as front | back, and lists review gaps of 1, 3, and 7 days from today.",
    formula: "Cards = non-empty lines. Reviews fall on day 1, day 3, and day 7.",
    example: "12 cards means you review the pack tomorrow, in 3 days, and in a week.",
    fields: [text("cards", "One card per line, front | back", "Mitochondria | Powerhouse\nOhm | V = IR")],
    solve: (i) => [{ label: "Cards", value: fmt(linesOf(s(i, "cards")).length, 0) }, { label: "Review again", value: "Tomorrow, in 3 days, and in 7 days" }],
  },
  {
    slug: "study-timetable-load",
    title: "Weekly Study Load",
    subject: "Writing",
    category: "productivity",
    summary: "Hours per subject if you split a weekly study budget by the credits you type, one subject per line as name, credits.",
    formula: "Hours for a subject = weekly hours × its credits / total credits.",
    example: "10 hours and two subjects of 4 and 1 credit gives 8 hours and 2 hours.",
    fields: [text("subjects", "name, credits", "Physics, 4\nEnglish, 1"), num("hours", "Hours you can study this week", 10, "h", 1, 80, 1)],
    solve(i) {
      const rows = linesOf(s(i, "subjects")).map((line) => {
        const [name, raw] = line.split(",");
        return { name: (name ?? "").trim(), credits: Number((raw ?? "").trim()) };
      }).filter((row) => row.name && Number.isFinite(row.credits) && row.credits > 0);
      const total = rows.reduce((sum, row) => sum + row.credits, 0);
      const textOut = rows.map((row) => `${row.name}: ${fmt((n(i, "hours") * row.credits) / total, 1)} h`).join("; ");
      return [{ label: "Split", value: textOut || "—" }];
    },
  },
  {
    slug: "cornell-notes-ratio",
    title: "Cornell Notes Split",
    subject: "Writing",
    category: "productivity",
    summary: "Splits a page of a known line count into the cue column, the notes column, and the summary, using the usual Cornell proportions.",
    formula: "Cues 30%, notes 60%, summary 10% of the lines, rounded.",
    example: "A 40-line page gives 12 cue lines, 24 note lines, and 4 summary lines.",
    fields: [num("lines", "Lines on the page", 40, "", 10, 80, 1)],
    solve(i) {
      const lines = n(i, "lines");
      return [
        numResult("Cue column", Math.round(lines * 0.3), 0, " lines"),
        numResult("Notes column", Math.round(lines * 0.6), 0, " lines"),
        numResult("Summary", Math.round(lines * 0.1), 0, " lines"),
      ];
    },
  },
  {
    slug: "character-count-form",
    title: "Form Character Count",
    subject: "Writing",
    category: "productivity",
    summary: "Characters left in a form field, counting spaces, which is what most application boxes do.",
    formula: "Left = limit − characters typed.",
    example: "A 150-character box with 40 characters typed has 110 left.",
    fields: [text("answer", "What you have typed", "I want to study physics."), num("limit", "Character limit", 150, "", 10, 5000, 1)],
    solve: (i) => [numResult("Characters left", n(i, "limit") - s(i, "answer").length, 0), { label: "Used", value: fmt(s(i, "answer").length, 0) }],
  },
  {
    slug: "sop-length-check",
    title: "Statement of Purpose Length",
    subject: "Writing",
    category: "productivity",
    summary: "Compares a statement with a word limit and a character limit at the same time. Universities ask for one or the other, sometimes both.",
    formula: "Words over = words − word limit. Characters over = characters − character limit.",
    example: "A 600-word draft against a 500-word limit is 100 words over.",
    fields: [text("draft", "Draft", "word ".repeat(20)), num("words", "Word limit", 500, "", 50, 2000, 10), num("chars", "Character limit", 3000, "", 100, 10000, 50)],
    solve(i) {
      const count = words(s(i, "draft")).length;
      const chars = s(i, "draft").length;
      return [
        { label: "Words", value: `${fmt(count, 0)} (${fmt(count - n(i, "words"), 0)} against the limit)` },
        { label: "Characters", value: `${fmt(chars, 0)} (${fmt(chars - n(i, "chars"), 0)} against the limit)` },
      ];
    },
  },
  {
    slug: "professor-email-blanks",
    title: "Email to a Professor",
    subject: "Writing",
    category: "productivity",
    summary: "Fills a short, plain email. It asks for one thing, names the course, and stops. You still have to check the tone before you send it.",
    formula: "Greeting, one sentence of context, one request, your name.",
    example: "A mail about office hours in Physics 201.",
    fields: [text("name", "Your name", "Anika Sharma"), text("course", "Course", "Physics 201"), text("ask", "The one thing you need", "ten minutes this week to go over problem 4")],
    solve: (i) => [{ label: "Draft", value: `Hello Professor,\n\nI am in ${s(i, "course").trim()}. I am writing to ask for ${s(i, "ask").trim()}.\n\nThank you,\n${s(i, "name").trim()}` }],
  },
  {
    slug: "lab-report-checklist",
    title: "Lab Report Section Check",
    subject: "Writing",
    category: "productivity",
    summary: "Checks a draft for the six headings a lab report usually needs. Matching is by the heading words, not by the quality of the science.",
    formula: "A section counts as present when its name appears in the draft.",
    example: "A draft that never says Results is flagged before you hand it in.",
    fields: [text("draft", "Paste the report", "Aim\nMethod\nResults\nDiscussion")],
    solve(i) {
      const draft = s(i, "draft").toLowerCase();
      const names = ["aim", "method", "results", "discussion", "conclusion", "references"];
      const missing = names.filter((name) => !draft.includes(name));
      return [{ label: missing.length ? "Still missing" : "All six names appear", value: missing.join(", ") || "Aim, method, results, discussion, conclusion, references" }];
    },
  },
  {
    slug: "quote-formatter",
    title: "Quote with a Lead-In",
    subject: "Writing",
    category: "productivity",
    summary: "Puts a quotation after a lead-in and adds the page you type. It uses straight quotes.",
    formula: "Lead-in: \"quotation\" (p. page).",
    example: "The handbook says: \"Attendance is checked daily\" (p. 12).",
    fields: [text("lead", "Lead-in", "The handbook says"), text("quote", "Quotation", "Attendance is checked daily"), text("page", "Page", "12")],
    solve: (i) => [{ label: "Sentence", value: `${s(i, "lead").trim()}: "${s(i, "quote").trim()}" (p. ${s(i, "page").trim()}).` }],
  },
  {
    slug: "footnote-converter",
    title: "Footnote Numbering",
    subject: "Writing",
    category: "productivity",
    summary: "Numbers a list of notes 1, 2, 3 so you can paste them under the page.",
    formula: "Each non-empty line becomes n. line.",
    example: "Two lines become 1. and 2.",
    fields: [text("notes", "One note per line", "Smith 2020, p. 4\nLab manual, p. 9")],
    solve: (i) => [{ label: "Numbered", value: linesOf(s(i, "notes")).map((line, index) => `${index + 1}. ${line}`).join("\n") || "—" }],
  },
  {
    slug: "word-goal-tracker",
    title: "Word Goal Tracker",
    subject: "Writing",
    category: "productivity",
    summary: "Words written against a goal, and the words per day if you spread the remainder over the days you have left.",
    formula: "Left = goal − written. Per day = left / days.",
    example: "400 written toward 1200, with 4 days left, is 200 words a day.",
    fields: [num("written", "Words written", 400, "", 0), num("goal", "Goal", 1200, "", 1), num("days", "Days left", 4, "", 1, 60, 1)],
    solve: (i) => [numResult("Words left", n(i, "goal") - n(i, "written"), 0), numResult("Words per remaining day", (n(i, "goal") - n(i, "written")) / n(i, "days"), 0)],
  },
  {
    slug: "source-deduper",
    title: "Source List Deduper",
    subject: "Writing",
    category: "productivity",
    summary: "Removes repeated lines from a source list, keeping the first copy. Comparison ignores capital letters.",
    formula: "A later line that matches an earlier line, ignoring case, is dropped.",
    example: "Two identical Smith lines become one.",
    fields: [text("lines", "One source per line", "Smith 2020\nsmith 2020\nRao 2019")],
    solve(i) {
      const seen = new Set<string>();
      const kept: string[] = [];
      linesOf(s(i, "lines")).forEach((line) => {
        const key = line.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          kept.push(line);
        }
      });
      return [{ label: "Unique sources", value: String(kept.length) }, { label: "List", value: kept.join("\n") || "—" }];
    },
  },
  {
    slug: "exam-week-hours",
    title: "Exam Week Hours",
    subject: "Writing",
    category: "productivity",
    summary: "Study hours you can actually put on an exam-week grid after sleep, meals, and travel.",
    formula: "Study hours a day = 24 − sleep − meals − travel. Week = that × days.",
    example: "8 hours sleep, 2 hours meals, 1 hour travel leaves 13 hours. Over 6 days that is 78 hours.",
    fields: [num("sleep", "Sleep", 8, "h", 0, 14, 0.5), num("meals", "Meals and breaks", 2, "h", 0, 8, 0.5), num("travel", "Travel", 1, "h", 0, 6, 0.5), num("days", "Exam days", 6, "", 1, 14, 1)],
    solve: (i) => {
      const day = 24 - n(i, "sleep") - n(i, "meals") - n(i, "travel");
      return [numResult("Hours in a day", day, 1), numResult("Hours in the stretch", day * n(i, "days"), 1)];
    },
  },
  {
    slug: "group-meeting-agenda",
    title: "Group Meeting Agenda",
    subject: "Writing",
    category: "productivity",
    summary: "Splits a meeting across the agenda lines you paste, and keeps the last five minutes for who does what.",
    formula: "Minutes per item = (meeting − 5) / items.",
    example: "A 40-minute meeting with 5 items gives 7 minutes each and 5 minutes to assign work.",
    fields: [text("items", "One agenda item per line", "Decide the question\nSplit the research\nCheck the slides"), num("minutes", "Meeting length", 40, "min", 10, 180, 5)],
    solve(i) {
      const count = linesOf(s(i, "items")).length;
      return [numResult("Minutes per item", count ? (n(i, "minutes") - 5) / count : NaN, 1), { label: "Held back to assign work", value: "5 min" }];
    },
  },
  {
    slug: "annotation-pace",
    title: "Annotation Pace",
    subject: "Writing",
    category: "productivity",
    summary: "How long a set of pages takes if you annotate at a pages-per-hour pace, and how many sittings that is.",
    formula: "Hours = pages / pace. Sittings = hours / hours per sitting.",
    example: "60 pages at 10 pages an hour is 6 hours. At 2 hours a sitting, that is 3 sittings.",
    fields: [num("pages", "Pages", 60, "", 1), num("pace", "Pages you annotate in an hour", 10, "", 1, 40, 1), num("sitting", "Hours in one sitting", 2, "h", 0.5, 6, 0.5)],
    solve: (i) => [numResult("Hours", n(i, "pages") / n(i, "pace"), 1), numResult("Sittings", n(i, "pages") / n(i, "pace") / n(i, "sitting"), 1)],
  },
  {
    slug: "student-monthly-budget",
    title: "Student Monthly Budget",
    subject: "Campus",
    category: "financial",
    summary: "What is left after rent, food, travel, and one other bill. A negative number means the month costs more than the money coming in.",
    formula: "Left = income − rent − food − travel − other.",
    example: "₹12,000 in, ₹5,000 rent, ₹3,500 food, ₹1,200 travel, ₹800 phone leaves ₹1,500.",
    fields: [num("in", "Money in", 12000, "₹", 0), num("rent", "Rent or hostel", 5000, "₹", 0), num("food", "Food", 3500, "₹", 0), num("travel", "Travel", 1200, "₹", 0), num("other", "Other bills", 800, "₹", 0)],
    solve: (i) => [numResult("Left", n(i, "in") - n(i, "rent") - n(i, "food") - n(i, "travel") - n(i, "other"), 0, " ₹")],
  },
  {
    slug: "hostel-mess-split",
    title: "Hostel Mess Split",
    subject: "Campus",
    category: "financial",
    summary: "Splits a mess bill by the days each person actually ate, not by a flat headcount.",
    formula: "Your share = bill × your days / total days eaten.",
    example: "A ₹9,000 bill, you ate 24 days, the room ate 70 days altogether. Your share is about ₹3,086.",
    fields: [num("bill", "Mess bill", 9000, "₹", 0), num("mine", "Days you ate", 24, "", 0), num("all", "Days eaten by everyone", 70, "", 1)],
    solve: (i) => [numResult("Your share", (n(i, "bill") * n(i, "mine")) / n(i, "all"), 0, " ₹")],
  },
  {
    slug: "education-loan-emi-small",
    title: "Education Loan EMI",
    subject: "Campus",
    category: "financial",
    summary: "Monthly payment on a reducing-balance education loan. This is the same EMI formula banks print. Fees and insurance are not inside it.",
    formula: "EMI = P × r × (1+r)^n / ((1+r)^n − 1), with r the monthly rate and n the number of months.",
    example: "₹4,00,000 at 9% a year for 5 years is about ₹8,303 a month.",
    fields: [num("p", "Principal", 400000, "₹", 0), num("rate", "Annual interest", 9, "%", 0, 30, 0.1), num("years", "Years", 5, "", 1, 20, 1)],
    solve(i) {
      const r = n(i, "rate") / 12 / 100;
      const months = n(i, "years") * 12;
      const emi = r === 0 ? n(i, "p") / months : (n(i, "p") * r * (1 + r) ** months) / ((1 + r) ** months - 1);
      return [numResult("EMI", emi, 0, " ₹"), numResult("Total paid", emi * months, 0, " ₹")];
    },
  },
  {
    slug: "part-time-versus-fees",
    title: "Part-Time Wage and Fees",
    subject: "Campus",
    category: "financial",
    summary: "How many months of a part-time job cover one semester's fees, after you keep a share of the wage for living costs.",
    formula: "Months = fees / (hourly wage × hours a week × 4 × share you can save).",
    example: "Fees ₹40,000, ₹100 an hour, 12 hours a week, saving half, takes about 16.7 weeks of that saving.",
    fields: [num("fees", "Semester fees", 40000, "₹", 0), num("wage", "Hourly wage", 100, "₹", 0), num("hours", "Hours a week", 12, "h", 0), num("save", "Share you can save", 50, "%", 1, 100, 1)],
    solve: (i) => [numResult("Weeks of saving", n(i, "fees") / (n(i, "wage") * n(i, "hours") * (n(i, "save") / 100)), 1)],
  },
  {
    slug: "commute-cost",
    title: "Commute Cost",
    subject: "Campus",
    category: "financial",
    summary: "What a term of travel costs from a daily fare and the days you actually go in.",
    formula: "Term cost = daily fare × days a week × weeks.",
    example: "₹40 a day, 5 days, 15 weeks is ₹3,000.",
    fields: [num("fare", "Daily fare", 40, "₹", 0), num("days", "Days a week", 5, "", 1, 7, 1), num("weeks", "Weeks in the term", 15, "", 1, 30, 1)],
    solve: (i) => [numResult("Term travel", n(i, "fare") * n(i, "days") * n(i, "weeks"), 0, " ₹")],
  },
  {
    slug: "print-shop-cost",
    title: "Print Shop Cost",
    subject: "Campus",
    category: "financial",
    summary: "Cost of printing and binding a submission. Single-sided and double-sided are separate rates.",
    formula: "Sheets = ceil(pages / sides per sheet). Cost = sheets × rate + binding.",
    example: "40 pages, double-sided at ₹1 a sheet, plus ₹20 binding, is ₹40.",
    fields: [num("pages", "Pages", 40, "", 1), num("sides", "Sides per sheet", 2, "", 1, 2, 1), num("rate", "Rate per sheet", 1, "₹", 0), num("bind", "Binding", 20, "₹", 0)],
    solve: (i) => [numResult("Cost", Math.ceil(n(i, "pages") / n(i, "sides")) * n(i, "rate") + n(i, "bind"), 0, " ₹")],
  },
  {
    slug: "laptop-cost-per-year",
    title: "Laptop Cost per Year of a Degree",
    subject: "Campus",
    category: "financial",
    summary: "Spreads a laptop's price over the years you expect to use it for the degree, after a resale amount.",
    formula: "Per year = (price − resale) / years.",
    example: "₹60,000 laptop, ₹15,000 resale, 4 years is ₹11,250 a year.",
    fields: [num("price", "Price", 60000, "₹", 0), num("resale", "Expected resale", 15000, "₹", 0), num("years", "Years of the degree", 4, "", 1, 8, 1)],
    solve: (i) => [numResult("Per year", (n(i, "price") - n(i, "resale")) / n(i, "years"), 0, " ₹")],
  },
  {
    slug: "roommate-rent-split",
    title: "Roommate Rent Split",
    subject: "Campus",
    category: "financial",
    summary: "Splits rent by the room sizes you type, in any unit, as long as every room uses the same unit.",
    formula: "Your rent = total × your room / sum of rooms.",
    example: "₹20,000 rent, rooms of 100 and 150. The smaller room pays ₹8,000.",
    fields: [num("rent", "Total rent", 20000, "₹", 0), num("mine", "Your room size", 100, "", 1), num("other", "Other rooms together", 150, "", 0)],
    solve: (i) => [numResult("Your rent", (n(i, "rent") * n(i, "mine")) / (n(i, "mine") + n(i, "other")), 0, " ₹")],
  },
  {
    slug: "pocket-money-planner",
    title: "Pocket Money Planner",
    subject: "Campus",
    category: "financial",
    summary: "Daily amount if a monthly sum has to last a number of days, after one bill you pay first.",
    formula: "Per day = (monthly − bill) / days.",
    example: "₹6,000, a ₹1,000 SIM recharge, 30 days, leaves ₹167 a day.",
    fields: [num("monthly", "Monthly amount", 6000, "₹", 0), num("bill", "Bill you pay first", 1000, "₹", 0), num("days", "Days", 30, "", 1, 31, 1)],
    solve: (i) => [numResult("Per day", (n(i, "monthly") - n(i, "bill")) / n(i, "days"), 0, " ₹")],
  },
  {
    slug: "group-project-cost-split",
    title: "Group Project Cost Split",
    subject: "Campus",
    category: "financial",
    summary: "Splits a project bill across members. Someone who did not pay yet owes the share; someone who paid the whole bill is owed the rest.",
    formula: "Each share = bill / members. You are owed bill − share if you paid the bill.",
    example: "₹1,500 among 5. Each share is ₹300. The person who paid is owed ₹1,200.",
    fields: [num("bill", "Bill", 1500, "₹", 0), num("members", "Members", 5, "", 1, 20, 1)],
    solve: (i) => [numResult("Each share", n(i, "bill") / n(i, "members"), 0, " ₹"), numResult("Owed to whoever paid it all", n(i, "bill") - n(i, "bill") / n(i, "members"), 0, " ₹")],
  },
  {
    slug: "library-fine",
    title: "Library Fine",
    subject: "Campus",
    category: "financial",
    summary: "Fine for a book that is late, with a cap if the library stops charging after a maximum.",
    formula: "Fine = min(days late × rate, cap).",
    example: "12 days late at ₹2, cap ₹20, is ₹20.",
    fields: [num("days", "Days late", 12, "", 0), num("rate", "Rate per day", 2, "₹", 0), num("cap", "Cap", 20, "₹", 0)],
    solve: (i) => [numResult("Fine", Math.min(n(i, "days") * n(i, "rate"), n(i, "cap")), 0, " ₹")],
  },
  {
    slug: "exam-form-fee-total",
    title: "Exam Form Fee",
    subject: "Campus",
    category: "financial",
    summary: "Adds a per-paper fee, a form fee, and a late fee if you are past the date. Set the late fee to 0 if you are on time.",
    formula: "Total = papers × paper fee + form fee + late fee.",
    example: "5 papers at ₹200, form ₹50, late ₹100 is ₹1,150.",
    fields: [num("papers", "Papers", 5, "", 1, 20, 1), num("each", "Fee per paper", 200, "₹", 0), num("form", "Form fee", 50, "₹", 0), num("late", "Late fee", 100, "₹", 0)],
    solve: (i) => [numResult("Total", n(i, "papers") * n(i, "each") + n(i, "form") + n(i, "late"), 0, " ₹")],
  },
  {
    slug: "internship-stipend-monthly",
    title: "Internship Stipend",
    subject: "Campus",
    category: "financial",
    summary: "Monthly take-home from a stipend quoted per month or per day. Pick the one your offer uses and set the other to 0.",
    formula: "If the monthly box is filled, that is the figure. Otherwise monthly = daily × days you expect to work.",
    example: "₹500 a day for 22 days is ₹11,000.",
    fields: [num("monthly", "Monthly stipend (0 if they quoted a day rate)", 0, "₹", 0), num("daily", "Day rate", 500, "₹", 0), num("days", "Days you expect to work", 22, "", 0, 31, 1)],
    solve: (i) => [numResult("A month", n(i, "monthly") > 0 ? n(i, "monthly") : n(i, "daily") * n(i, "days"), 0, " ₹")],
  },
  {
    slug: "scholarship-gap",
    title: "Scholarship and the Fee Gap",
    subject: "Campus",
    category: "financial",
    summary: "What you still have to pay after a scholarship. A scholarship larger than the fees shows as money left, not as a negative fee.",
    formula: "Gap = max(0, fees − scholarship).",
    example: "Fees ₹80,000 and a ₹50,000 scholarship leave ₹30,000 to pay.",
    fields: [num("fees", "Fees", 80000, "₹", 0), num("award", "Scholarship", 50000, "₹", 0)],
    solve: (i) => [numResult("Still to pay", Math.max(0, n(i, "fees") - n(i, "award")), 0, " ₹")],
  },
  {
    slug: "canteen-weekly-spend",
    title: "Canteen Weekly Spend",
    subject: "Campus",
    category: "financial",
    summary: "A week of canteen meals from a typical meal price and how many meals you buy.",
    formula: "Week = meal price × meals a day × days.",
    example: "₹70, twice a day, 5 days is ₹700.",
    fields: [num("price", "Typical meal", 70, "₹", 0), num("meals", "Meals a day", 2, "", 0, 5, 1), num("days", "Days", 5, "", 1, 7, 1)],
    solve: (i) => [numResult("This week", n(i, "price") * n(i, "meals") * n(i, "days"), 0, " ₹")],
  },
  {
    slug: "data-versus-wifi",
    title: "Data Recharge versus Wi-Fi",
    subject: "Campus",
    category: "financial",
    summary: "Monthly cost of a phone recharge against a shared Wi-Fi bill divided by the people on it.",
    formula: "Wi-Fi each = bill / people. The cheaper one is the lower of that and the recharge.",
    example: "A ₹300 recharge against a ₹800 Wi-Fi bill split four ways. Wi-Fi is ₹200 each.",
    fields: [num("recharge", "Monthly recharge", 300, "₹", 0), num("wifi", "Wi-Fi bill", 800, "₹", 0), num("people", "People sharing Wi-Fi", 4, "", 1, 12, 1)],
    solve(i) {
      const each = n(i, "wifi") / n(i, "people");
      return [numResult("Wi-Fi each", each, 0, " ₹"), { label: "Cheaper", value: each < n(i, "recharge") ? "The shared Wi-Fi" : "The recharge" }];
    },
  },
  {
    slug: "textbook-buy-or-borrow",
    title: "Buy or Borrow a Textbook",
    subject: "Campus",
    category: "financial",
    summary: "Compares buying a book and selling it later with borrowing it for a fee. Whichever number is smaller costs less.",
    formula: "Buy net = price − resale. Borrow = fee.",
    example: "₹900 book, ₹400 resale, library fee ₹150. Borrowing costs less.",
    fields: [num("price", "Buy price", 900, "₹", 0), num("resale", "What you could sell it for", 400, "₹", 0), num("fee", "Borrowing fee", 150, "₹", 0)],
    solve(i) {
      const buy = n(i, "price") - n(i, "resale");
      return [numResult("Cost if you buy and resell", buy, 0, " ₹"), { label: "Lower cost", value: buy <= n(i, "fee") ? "Buying and reselling" : "Borrowing" }];
    },
  },
  {
    slug: "photocopy-packet",
    title: "Photocopy Packet",
    subject: "Campus",
    category: "financial",
    summary: "Cost of a notes packet for a whole group, and the cost if you only copy the pages you were assigned.",
    formula: "Full packet = pages × rate. Your part = pages × your share × rate.",
    example: "120 pages at ₹0.5, and you need a quarter of them, is ₹60 for the packet and ₹15 for your part.",
    fields: [num("pages", "Pages", 120, "", 1), num("rate", "Rate per page", 0.5, "₹", 0), num("share", "Share you were assigned", 25, "%", 1, 100, 1)],
    solve: (i) => [numResult("Whole packet", n(i, "pages") * n(i, "rate"), 0, " ₹"), numResult("Your pages", n(i, "pages") * (n(i, "share") / 100) * n(i, "rate"), 0, " ₹")],
  },
  {
    slug: "semester-week-counter",
    title: "Weeks Left in the Semester",
    subject: "Campus",
    category: "productivity",
    summary: "Weeks between today and the last teaching day. Month is 1 for January.",
    formula: "Weeks = days / 7.",
    example: "A last day 70 days away is 10 weeks.",
    fields: [num("year", "Year", 2026, "", 2024, 2035, 1), num("month", "Month", 4, "", 1, 12, 1), num("day", "Day", 30, "", 1, 31, 1)],
    solve(i) {
      const end = new Date(n(i, "year"), n(i, "month") - 1, n(i, "day"));
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const days = Math.round((end.getTime() - today.getTime()) / 86400000);
      return [numResult(days >= 0 ? "Weeks left" : "Weeks since that day", Math.abs(days) / 7, 1)];
    },
  },
];
