import { numResult } from "./helpers";
import { fmt, n, num, s, text, type StudentTool } from "./types";

function bits(value: number): string {
  if (!Number.isFinite(value) || value < 0) return "—";
  return Math.round(value).toString(2);
}

export const TECH_TOOLS: StudentTool[] = [
  {
    slug: "truth-table-and",
    title: "AND Truth Table",
    subject: "Computer science",
    category: "developer",
    summary: "The output of A AND B. Both inputs are 0 or 1.",
    formula: "Output is 1 only when both inputs are 1.",
    example: "1 AND 0 is 0.",
    fields: [num("a", "A", 1, "", 0, 1, 1), num("b", "B", 0, "", 0, 1, 1)],
    solve: (i) => [{ label: "A AND B", value: n(i, "a") === 1 && n(i, "b") === 1 ? "1" : "0" }],
  },
  {
    slug: "truth-table-or",
    title: "OR Truth Table",
    subject: "Computer science",
    category: "developer",
    summary: "The output of A OR B.",
    formula: "Output is 1 when either input is 1.",
    example: "1 OR 0 is 1.",
    fields: [num("a", "A", 1, "", 0, 1, 1), num("b", "B", 0, "", 0, 1, 1)],
    solve: (i) => [{ label: "A OR B", value: n(i, "a") === 1 || n(i, "b") === 1 ? "1" : "0" }],
  },
  {
    slug: "boolean-two-step",
    title: "Two-Step Boolean",
    subject: "Computer science",
    category: "developer",
    summary: "Evaluates (A AND B) OR C so you can check a line of a truth table without drawing the whole table.",
    formula: "Result = (A ∧ B) ∨ C. Inputs are 0 or 1.",
    example: "A 1, B 0, C 1 is 1.",
    fields: [num("a", "A", 1, "", 0, 1, 1), num("b", "B", 0, "", 0, 1, 1), num("c", "C", 1, "", 0, 1, 1)],
    solve: (i) => [{ label: "(A AND B) OR C", value: (n(i, "a") === 1 && n(i, "b") === 1) || n(i, "c") === 1 ? "1" : "0" }],
  },
  {
    slug: "twos-complement",
    title: "Two's Complement",
    subject: "Computer science",
    category: "developer",
    summary: "The 8-bit two's complement pattern of a whole number from −128 to 127.",
    formula: "Positive numbers are ordinary binary. A negative number is the complement of its absolute value plus one, in 8 bits.",
    example: "−5 is 11111011.",
    fields: [num("value", "Number", -5, "", -128, 127, 1)],
    solve(i) {
      const value = Math.round(n(i, "value"));
      const bits8 = (value < 0 ? (256 + value) : value).toString(2).padStart(8, "0");
      return [{ label: "8-bit pattern", value: bits8 }];
    },
  },
  {
    slug: "endian-bytes",
    title: "Endian Byte Order",
    subject: "Computer science",
    category: "developer",
    summary: "Shows a whole number's bytes with the most significant byte first and with the least significant byte first.",
    formula: "Big-endian writes the high byte on the left. Little-endian writes it on the right.",
    example: "0x1234 is 12 34 big-endian and 34 12 little-endian.",
    fields: [num("value", "Number", 4660, "", 0, 65535, 1)],
    solve(i) {
      const hex = Math.round(n(i, "value")).toString(16).padStart(4, "0");
      const bytes = hex.match(/../g) ?? [];
      return [
        { label: "Big-endian", value: bytes.join(" ") },
        { label: "Little-endian", value: [...bytes].reverse().join(" ") },
      ];
    },
  },
  {
    slug: "hamming-distance",
    title: "Hamming Distance",
    subject: "Computer science",
    category: "developer",
    summary: "How many bit positions differ between two equal-length binary strings.",
    formula: "Distance = count of positions where the bits are not equal.",
    example: "1011 and 1001 differ in one place, so the distance is 1.",
    fields: [text("a", "First bits", "1011"), text("b", "Second bits", "1001")],
    solve(i) {
      const a = s(i, "a").replace(/\s/g, "");
      const b = s(i, "b").replace(/\s/g, "");
      if (a.length !== b.length) return [{ label: "Distance", value: "The strings need the same length" }];
      let diff = 0;
      for (let k = 0; k < a.length; k += 1) if (a[k] !== b[k]) diff += 1;
      return [{ label: "Distance", value: String(diff) }];
    },
  },
  {
    slug: "logic-gate-xor",
    title: "XOR Gate",
    subject: "Computer science",
    category: "developer",
    summary: "Exclusive or: 1 when the inputs differ.",
    formula: "A XOR B is 1 when exactly one of A and B is 1.",
    example: "1 XOR 1 is 0.",
    fields: [num("a", "A", 1, "", 0, 1, 1), num("b", "B", 1, "", 0, 1, 1)],
    solve: (i) => [{ label: "A XOR B", value: n(i, "a") === n(i, "b") ? "0" : "1" }],
  },
  {
    slug: "karnaugh-pair-count",
    title: "Karnaugh Pair Count",
    subject: "Computer science",
    category: "developer",
    summary: "How many cells a group of 1s covers when you circle pairs, quads, or octets on a Karnaugh map. You type the group size.",
    formula: "A legal group has 1, 2, 4, or 8 cells. Anything else is not a single circle.",
    example: "A group of 4 cells is one quad.",
    fields: [num("cells", "Cells in the circle", 4, "", 1, 16, 1)],
    solve(i) {
      const cells = n(i, "cells");
      const legal = cells === 1 || cells === 2 || cells === 4 || cells === 8 || cells === 16;
      return [{ label: "Circle", value: legal ? `A legal group of ${cells}` : "Not a power of two, so it is not one circle" }];
    },
  },
  {
    slug: "floating-point-split",
    title: "Floating-Point Split",
    subject: "Computer science",
    category: "developer",
    summary: "Splits a number into the coefficient and the power of two, which is the idea behind binary floating point.",
    formula: "value = coefficient × 2^exponent, with the coefficient between 1 and 2 for a non-zero number.",
    example: "12 is 1.5 × 2^3.",
    fields: [num("value", "Number", 12)],
    solve(i) {
      const value = n(i, "value");
      if (value === 0) return [{ label: "Split", value: "0" }];
      const exp = Math.floor(Math.log2(Math.abs(value)));
      return [{ label: "Split", value: `${fmt(value / 2 ** exp, 4)} × 2^${exp}` }];
    },
  },
  {
    slug: "ascii-lookup",
    title: "ASCII Code Lookup",
    subject: "Computer science",
    category: "developer",
    summary: "The character for a code from 0 to 127, or the code of the first character you type. Fill one side and leave the other empty.",
    formula: "Character = the ASCII symbol for that code.",
    example: "Code 65 is A.",
    fields: [num("code", "Code (0 to look up text instead)", 65, "", 0, 127, 1), text("ch", "Or type a character", "")],
    solve(i) {
      if (s(i, "ch").trim()) return [{ label: "Code of the first character", value: String(s(i, "ch").charCodeAt(0)) }];
      return [{ label: "Character", value: JSON.stringify(String.fromCharCode(n(i, "code"))) }];
    },
  },
  {
    slug: "subnet-host-count",
    title: "Subnet Host Count",
    subject: "Computer science",
    category: "developer",
    summary: "How many usable hosts a prefix leaves in an IPv4 subnet. The network address and the broadcast address are not hosts.",
    formula: "Usable = 2^(32 − prefix) − 2.",
    example: "A /24 has 254 usable hosts.",
    fields: [num("prefix", "Prefix length", 24, "", 1, 30, 1)],
    solve: (i) => [numResult("Usable hosts", 2 ** (32 - n(i, "prefix")) - 2, 0)],
  },
  {
    slug: "big-o-step-compare",
    title: "Big-O Step Compare",
    subject: "Computer science",
    category: "developer",
    summary: "How many steps n, n log2 n, and n² stand for at the input size you type. It is a count, not a proof.",
    formula: "Linear = n. Linearithmic = n × log2(n). Quadratic = n².",
    example: "At n = 1000, quadratic is a million steps.",
    fields: [num("n", "n", 1000, "", 1, 100000, 1)],
    solve: (i) => [numResult("n", n(i, "n"), 0), numResult("n log2 n", n(i, "n") * Math.log2(n(i, "n")), 0), numResult("n²", n(i, "n") ** 2, 0)],
  },
  {
    slug: "recursion-call-count",
    title: "Recursion Call Count",
    subject: "Computer science",
    category: "developer",
    summary: "Calls made by a recursion that branches into a fixed number of calls and stops at depth 0. A binary tree of depth d makes 2^(d+1) − 1 calls.",
    formula: "Calls = (branch^(depth+1) − 1) / (branch − 1) when branch is not 1.",
    example: "Two branches and depth 3 is 15 calls.",
    fields: [num("branch", "Calls each call makes", 2, "", 1, 6, 1), num("depth", "Depth", 3, "", 0, 12, 1)],
    solve(i) {
      const b = n(i, "branch");
      const d = n(i, "depth");
      const calls = b === 1 ? d + 1 : (b ** (d + 1) - 1) / (b - 1);
      return [numResult("Calls", calls, 0)];
    },
  },
  {
    slug: "array-index-span",
    title: "Array Index Span",
    subject: "Computer science",
    category: "developer",
    summary: "The last valid index, and the byte offset of an element if each element has a fixed width.",
    formula: "Last index = length − 1. Offset = index × width.",
    example: "An array of 8 ints of 4 bytes: the last index is 7, and index 3 starts at byte 12.",
    fields: [num("length", "Length", 8, "", 1), num("index", "Index", 3, "", 0), num("width", "Bytes per element", 4, "", 1)],
    solve(i) {
      const ok = n(i, "index") >= 0 && n(i, "index") < n(i, "length");
      return [
        numResult("Last index", n(i, "length") - 1, 0),
        { label: "Offset of that index", value: ok ? `${fmt(n(i, "index") * n(i, "width"), 0)} bytes` : "That index is outside the array" },
      ];
    },
  },
  {
    slug: "string-bytes",
    title: "String Length and UTF-8 Bytes",
    subject: "Computer science",
    category: "developer",
    summary: "Characters in a string, and how many bytes UTF-8 uses. They differ once the text leaves plain English.",
    formula: "Bytes = the UTF-8 encoding length.",
    example: "café is 4 characters and 5 bytes.",
    fields: [text("value", "Text", "café")],
    solve: (i) => [{ label: "Characters", value: fmt([...s(i, "value")].length, 0) }, { label: "UTF-8 bytes", value: fmt(new TextEncoder().encode(s(i, "value")).length, 0) }],
  },
  {
    slug: "ipv4-to-binary",
    title: "IPv4 to Binary",
    subject: "Computer science",
    category: "developer",
    summary: "Writes each octet of an IPv4 address as 8 bits.",
    formula: "Each number from 0 to 255 becomes eight bits.",
    example: "192.168.0.1 starts 11000000 10101000.",
    fields: [num("a", "First octet", 192, "", 0, 255, 1), num("b", "Second", 168, "", 0, 255, 1), num("c", "Third", 0, "", 0, 255, 1), num("d", "Fourth", 1, "", 0, 255, 1)],
    solve: (i) => [{ label: "Bits", value: [n(i, "a"), n(i, "b"), n(i, "c"), n(i, "d")].map((part) => Math.round(part).toString(2).padStart(8, "0")).join(" ") }],
  },
  {
    slug: "bitwise-and-or-xor",
    title: "Bitwise AND, OR, XOR",
    subject: "Computer science",
    category: "developer",
    summary: "The three bitwise results of two whole numbers, shown in decimal and binary.",
    formula: "Each bit is combined on its own.",
    example: "6 (110) AND 3 (011) is 2.",
    fields: [num("a", "A", 6, "", 0, 65535, 1), num("b", "B", 3, "", 0, 65535, 1)],
    solve(i) {
      const a = Math.round(n(i, "a"));
      const b = Math.round(n(i, "b"));
      return [
        { label: "AND", value: `${a & b} (${bits(a & b)})` },
        { label: "OR", value: `${a | b} (${bits(a | b)})` },
        { label: "XOR", value: `${a ^ b} (${bits(a ^ b)})` },
      ];
    },
  },
  {
    slug: "pseudocode-step-count",
    title: "Pseudocode Step Count",
    subject: "Computer science",
    category: "developer",
    summary: "Counts the steps in a pseudocode list and the nested lines that start with a space or a dash, which are the ones inside a loop or a branch.",
    formula: "Steps = non-empty lines. Nested = lines that start with a space or -.",
    example: "Three lines, one indented, is 3 steps of which 1 is nested.",
    fields: [text("code", "One step per line", "read n\n- if n > 0\nprint n")],
    solve(i) {
      const lines = s(i, "code").split(/\r?\n/).filter((line) => line.trim());
      const nested = lines.filter((line) => /^[\s-]/.test(line)).length;
      return [{ label: "Steps", value: String(lines.length) }, { label: "Nested", value: String(nested) }];
    },
  },
  {
    slug: "base-change-class",
    title: "Binary, Decimal, Hex",
    subject: "Computer science",
    category: "developer",
    summary: "One whole number written in binary, decimal, and hexadecimal. For a class worksheet, not for numbers past what JavaScript can hold exactly.",
    formula: "The same integer in base 2, 10, and 16.",
    example: "255 is 11111111 and ff.",
    fields: [num("value", "Decimal number", 255, "", 0, 1e9, 1)],
    solve(i) {
      const value = Math.round(n(i, "value"));
      return [
        { label: "Binary", value: value.toString(2) },
        { label: "Hex", value: value.toString(16) },
      ];
    },
  },
  {
    slug: "number-base-quiz-check",
    title: "Number Base Answer Check",
    subject: "Computer science",
    category: "developer",
    summary: "Checks an answer you converted by hand. Type the number, the base you converted into, and the digits you wrote.",
    formula: "Your digits are read in that base and compared with the decimal number.",
    example: "13 in base 2 is 1101. Typing 1101 is marked correct.",
    fields: [num("value", "Decimal number", 13, "", 0), num("base", "Base you used", 2, "", 2, 16, 1), text("answer", "Digits you wrote", "1101")],
    solve(i) {
      const parsed = parseInt(s(i, "answer").trim(), n(i, "base"));
      return [{ label: "Check", value: parsed === Math.round(n(i, "value")) ? "Correct" : `That is ${Number.isFinite(parsed) ? parsed : "not a number"} in decimal` }];
    },
  },
  {
    slug: "golden-ratio-split",
    title: "Golden Ratio Split",
    subject: "Design",
    category: "design",
    summary: "Splits a length into the golden ratio, about 1 to 1.618. Useful for a poster column or a photograph crop.",
    formula: "Long part = length / 1.618. Short part = length − long part.",
    example: "1000 px splits into about 618 px and 382 px.",
    fields: [num("length", "Length", 1000, "px", 1)],
    solve(i) {
      const long = n(i, "length") / 1.6180339887;
      return [numResult("Longer part", long, 1, " px"), numResult("Shorter part", n(i, "length") - long, 1, " px")];
    },
  },
  {
    slug: "type-scale",
    title: "Type Scale",
    subject: "Design",
    category: "design",
    summary: "Five type sizes starting from a body size, each multiplied by a ratio. 1.25 is a major third, which is a common school-project scale.",
    formula: "Next size = previous × ratio.",
    example: "16 px at 1.25 gives 16, 20, 25, 31, 39.",
    fields: [num("body", "Body size", 16, "px", 8, 32, 1), num("ratio", "Ratio", 1.25, "", 1.05, 1.6, 0.01)],
    solve(i) {
      const sizes = [0, 1, 2, 3, 4].map((step) => fmt(n(i, "body") * n(i, "ratio") ** step, 1));
      return [{ label: "Sizes", value: sizes.join(" → ") }];
    },
  },
  {
    slug: "print-dpi-pixels",
    title: "Print DPI to Pixels",
    subject: "Design",
    category: "design",
    summary: "Pixel size of a print when you know the centimetres and the DPI. One inch is 2.54 cm.",
    formula: "Pixels = (cm / 2.54) × DPI.",
    example: "A 10 cm side at 300 DPI is about 1181 px.",
    fields: [num("cm", "Side", 10, "cm", 0.1), num("dpi", "DPI", 300, "", 72, 1200, 1)],
    solve: (i) => [numResult("Pixels", (n(i, "cm") / 2.54) * n(i, "dpi"), 0)],
  },
  {
    slug: "a4-pixel-size",
    title: "A4 in Pixels",
    subject: "Design",
    category: "design",
    summary: "A4 is 210 × 297 mm. This is that page in pixels at the DPI you are exporting.",
    formula: "Pixels = mm / 25.4 × DPI.",
    example: "A4 at 300 DPI is 2480 × 3508 px.",
    fields: [num("dpi", "DPI", 300, "", 72, 600, 1)],
    solve: (i) => [{ label: "Pixels", value: `${fmt((210 / 25.4) * n(i, "dpi"), 0)} × ${fmt((297 / 25.4) * n(i, "dpi"), 0)}` }],
  },
  {
    slug: "rule-of-thirds",
    title: "Rule of Thirds Lines",
    subject: "Design",
    category: "design",
    summary: "The two horizontal and two vertical positions, in pixels, where a thirds grid crosses a frame.",
    formula: "Lines sit at one third and two thirds of each side.",
    example: "A 1920 × 1080 frame has vertical lines at 640 and 1280.",
    fields: [num("w", "Width", 1920, "px", 1), num("h", "Height", 1080, "px", 1)],
    solve: (i) => [{ label: "Vertical lines", value: `${fmt(n(i, "w") / 3, 0)} and ${fmt((2 * n(i, "w")) / 3, 0)}` }, { label: "Horizontal lines", value: `${fmt(n(i, "h") / 3, 0)} and ${fmt((2 * n(i, "h")) / 3, 0)}` }],
  },
  {
    slug: "baseline-grid",
    title: "Baseline Grid",
    subject: "Design",
    category: "design",
    summary: "How many baselines fit in a text column, from the line height.",
    formula: "Lines = floor(column height / line height).",
    example: "A 600 px column with 24 px leading holds 25 lines.",
    fields: [num("height", "Column height", 600, "px", 1), num("line", "Line height", 24, "px", 1)],
    solve: (i) => [numResult("Lines that fit", Math.floor(n(i, "height") / n(i, "line")), 0)],
  },
  {
    slug: "line-height-from-size",
    title: "Line Height from Font Size",
    subject: "Design",
    category: "design",
    summary: "A line height from a font size and a multiplier. Body text is often 1.4 to 1.6.",
    formula: "Line height = font size × multiplier.",
    example: "16 px at 1.5 is 24 px.",
    fields: [num("size", "Font size", 16, "px", 8, 96, 1), num("mult", "Multiplier", 1.5, "", 1, 2.2, 0.05)],
    solve: (i) => [numResult("Line height", n(i, "size") * n(i, "mult"), 1, " px")],
  },
  {
    slug: "column-width",
    title: "Column Width",
    subject: "Design",
    category: "design",
    summary: "The width of one column when a page has gutters between the columns.",
    formula: "Column = (page − gutter × (columns − 1)) / columns.",
    example: "1200 px, 3 columns, 24 px gutters. Each column is 384 px.",
    fields: [num("page", "Page width", 1200, "px", 1), num("cols", "Columns", 3, "", 1, 12, 1), num("gutter", "Gutter", 24, "px", 0)],
    solve: (i) => [numResult("Column", (n(i, "page") - n(i, "gutter") * (n(i, "cols") - 1)) / n(i, "cols"), 1, " px")],
  },
  {
    slug: "poster-margin",
    title: "Poster Margin",
    subject: "Design",
    category: "design",
    summary: "The inner width and height after an even margin on every side.",
    formula: "Inner width = width − 2 × margin.",
    example: "A 1000 × 1400 poster with a 40 px margin has an inner area of 920 × 1320.",
    fields: [num("w", "Width", 1000, "px", 1), num("h", "Height", 1400, "px", 1), num("m", "Margin", 40, "px", 0)],
    solve: (i) => [{ label: "Inner area", value: `${fmt(n(i, "w") - 2 * n(i, "m"), 0)} × ${fmt(n(i, "h") - 2 * n(i, "m"), 0)}` }],
  },
  {
    slug: "palette-contrast-pair",
    title: "Two-Colour Contrast",
    subject: "Design",
    category: "design",
    summary: "Contrast ratio of two hex colours, using the WCAG relative-luminance formula. 4.5 is the usual body-text minimum.",
    formula: "Ratio = (lighter + 0.05) / (darker + 0.05).",
    example: "Black on white is 21. White on white is 1.",
    fields: [text("fg", "Text colour", "#112233"), text("bg", "Background", "#f4f7fb")],
    solve(i) {
      const lum = (hex: string) => {
        const raw = hex.trim().replace("#", "");
        const full = raw.length === 3 ? raw.split("").map((ch) => ch + ch).join("") : raw;
        const nums = [0, 2, 4].map((start) => parseInt(full.slice(start, start + 2), 16) / 255);
        if (nums.some((part) => Number.isNaN(part))) return NaN;
        const lin = nums.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
        return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
      };
      const a = lum(s(i, "fg"));
      const b = lum(s(i, "bg"));
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      return [numResult("Contrast", ratio, 2, " : 1"), { label: "Body text at 4.5", value: ratio >= 4.5 ? "Meets 4.5" : "Below 4.5" }];
    },
  },
  {
    slug: "bmr-mifflin",
    title: "BMR with Mifflin-St Jeor",
    subject: "Health",
    category: "financial",
    summary: "Basal metabolic rate from the Mifflin-St Jeor equation. Sex is 1 for the male equation and 0 for the female equation, which is how the paper wrote the constant.",
    formula: "BMR = 10×kg + 6.25×cm − 5×age + 5 for the male equation, or −161 for the female equation.",
    example: "60 kg, 165 cm, age 20, female equation is about 1345 kcal.",
    fields: [num("kg", "Weight", 60, "kg", 20, 200, 0.5), num("cm", "Height", 165, "cm", 100, 230, 1), num("age", "Age", 20, "", 10, 80, 1), num("male", "1 for male equation, 0 for female", 0, "", 0, 1, 1)],
    solve: (i) => [numResult("BMR", 10 * n(i, "kg") + 6.25 * n(i, "cm") - 5 * n(i, "age") + (n(i, "male") === 1 ? 5 : -161), 0, " kcal")],
  },
  {
    slug: "protein-target",
    title: "Protein Target",
    subject: "Health",
    category: "financial",
    summary: "A daily protein figure from body weight and a grams-per-kilo choice. 0.8 is a common sedentary reference. Athletes often use more. This is not a prescription.",
    formula: "Grams = weight × grams per kilo.",
    example: "55 kg at 0.8 g/kg is 44 g.",
    fields: [num("kg", "Weight", 55, "kg", 20, 200, 0.5), num("rate", "Grams per kilo", 0.8, "g", 0.5, 2.5, 0.1)],
    solve: (i) => [numResult("Protein", n(i, "kg") * n(i, "rate"), 0, " g")],
  },
  {
    slug: "days-until-birthday",
    title: "Days Until a Birthday",
    subject: "Health",
    category: "productivity",
    summary: "Days until the next time a month and day come around. If that date has passed this year, it uses next year.",
    formula: "Days = next occurrence − today.",
    example: "A birthday tomorrow is 1 day.",
    fields: [num("month", "Month", 8, "", 1, 12, 1), num("day", "Day", 15, "", 1, 31, 1)],
    solve(i) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      let next = new Date(today.getFullYear(), n(i, "month") - 1, n(i, "day"));
      if (next < today) next = new Date(today.getFullYear() + 1, n(i, "month") - 1, n(i, "day"));
      return [numResult("Days", Math.round((next.getTime() - today.getTime()) / 86400000), 0)];
    },
  },
  {
    slug: "age-on-a-date",
    title: "Age on a Date",
    subject: "Health",
    category: "productivity",
    summary: "Age in whole years on a chosen date, from a birth date. Useful for a form that asks your age as of 1 June.",
    formula: "Years = year difference, minus one if the birthday has not happened yet on that date.",
    example: "Born 15 August 2006, age on 1 June 2026 is 19.",
    fields: [num("by", "Birth year", 2006, "", 1980, 2025, 1), num("bm", "Birth month", 8, "", 1, 12, 1), num("bd", "Birth day", 15, "", 1, 31, 1), num("y", "On year", 2026, "", 2000, 2040, 1), num("m", "On month", 6, "", 1, 12, 1), num("d", "On day", 1, "", 1, 31, 1)],
    solve(i) {
      let age = n(i, "y") - n(i, "by");
      if (n(i, "m") < n(i, "bm") || (n(i, "m") === n(i, "bm") && n(i, "d") < n(i, "bd"))) age -= 1;
      return [numResult("Age in whole years", age, 0)];
    },
  },
  {
    slug: "study-break-timer-plan",
    title: "Study and Break Plan",
    subject: "Health",
    category: "productivity",
    summary: "How many focus blocks and how many break minutes fit in a study session.",
    formula: "Blocks = floor(session / (focus + break)). Break minutes = blocks × break.",
    example: "120 minutes with 25 on and 5 off is 4 blocks and 20 minutes of breaks.",
    fields: [num("session", "Session", 120, "min", 10), num("focus", "Focus block", 25, "min", 5), num("rest", "Break", 5, "min", 0)],
    solve: (i) => {
      const blocks = Math.floor(n(i, "session") / (n(i, "focus") + n(i, "rest")));
      return [numResult("Focus blocks", blocks, 0), numResult("Break minutes", blocks * n(i, "rest"), 0)];
    },
  },
  {
    slug: "sleep-before-exam",
    title: "Sleep Before an Exam",
    subject: "Health",
    category: "productivity",
    summary: "The clock time to get into bed if you want a number of hours before an exam. Type the exam as hours and minutes on a 24-hour clock.",
    formula: "Bed time = exam time − hours of sleep − minutes to get ready.",
    example: "A 9:00 exam, 8 hours of sleep, 45 minutes to get ready, means bed at 00:15.",
    fields: [num("hour", "Exam hour", 9, "", 0, 23, 1), num("minute", "Exam minute", 0, "", 0, 59, 1), num("sleep", "Hours of sleep", 8, "h", 4, 12, 0.5), num("ready", "Minutes to get ready", 45, "min", 0, 120, 5)],
    solve(i) {
      const exam = n(i, "hour") * 60 + n(i, "minute");
      let bed = exam - n(i, "sleep") * 60 - n(i, "ready");
      if (bed < 0) bed += 1440;
      const h = Math.floor(bed / 60);
      const m = Math.round(bed % 60);
      return [{ label: "Be in bed by", value: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}` }];
    },
  },
  {
    slug: "water-by-hours",
    title: "Water Across a Study Day",
    subject: "Health",
    category: "financial",
    summary: "Splits a daily water target across the hours you are awake, so a bottle has a pace rather than a single number.",
    formula: "ml per hour = daily ml / hours awake.",
    example: "2500 ml over 16 hours is about 156 ml an hour.",
    fields: [num("ml", "Daily target", 2500, "ml", 500, 6000, 50), num("awake", "Hours awake", 16, "h", 8, 20, 1)],
    solve: (i) => [numResult("Per hour", n(i, "ml") / n(i, "awake"), 0, " ml")],
  },
  {
    slug: "calorie-from-macros",
    title: "Calories from a Meal's Macros",
    subject: "Health",
    category: "financial",
    summary: "Calories in one meal from grams of carbohydrate, protein, and fat. Carbs and protein are 4 kcal/g. Fat is 9.",
    formula: "kcal = 4×carb + 4×protein + 9×fat.",
    example: "40 g carb, 20 g protein, 10 g fat is 330 kcal.",
    fields: [num("carb", "Carbohydrate", 40, "g", 0), num("protein", "Protein", 20, "g", 0), num("fat", "Fat", 10, "g", 0)],
    solve: (i) => [numResult("Calories", 4 * n(i, "carb") + 4 * n(i, "protein") + 9 * n(i, "fat"), 0, " kcal")],
  },
  {
    slug: "steps-to-km",
    title: "Steps to Kilometres",
    subject: "Health",
    category: "productivity",
    summary: "Distance from a step count and your step length. A step length near 0.7 m is a common walking estimate. Measure yours if you can.",
    formula: "km = steps × step length in metres / 1000.",
    example: "8000 steps at 0.7 m is 5.6 km.",
    fields: [num("steps", "Steps", 8000, "", 0), num("length", "Step length", 0.7, "m", 0.3, 1.2, 0.01)],
    solve: (i) => [numResult("Distance", (n(i, "steps") * n(i, "length")) / 1000, 2, " km")],
  },
  {
    slug: "bmi-category-bands",
    title: "BMI with the Band Written Out",
    subject: "Health",
    category: "financial",
    summary: "Body mass index and the WHO adult band. It is a screening number for adults, not a diagnosis, and it is a poor fit for children.",
    formula: "BMI = kg / m². Below 18.5, 18.5–24.9, 25–29.9, 30 and above.",
    example: "60 kg at 1.65 m is about 22, inside 18.5–24.9.",
    fields: [num("kg", "Weight", 60, "kg", 20, 200, 0.5), num("cm", "Height", 165, "cm", 100, 230, 1)],
    solve(i) {
      const bmi = n(i, "kg") / (n(i, "cm") / 100) ** 2;
      const band = bmi < 18.5 ? "Below 18.5" : bmi < 25 ? "18.5 to 24.9" : bmi < 30 ? "25 to 29.9" : "30 or above";
      return [numResult("BMI", bmi, 1), { label: "WHO adult band", value: band }];
    },
  },
  {
    slug: "study-caffeine-cutoff",
    title: "Caffeine Cutoff for Sleep",
    subject: "Health",
    category: "productivity",
    summary: "A clock time to stop caffeine if you want a gap before bed. It does not measure what is in your cup.",
    formula: "Cutoff = bedtime − hours of gap.",
    example: "Bed at 23:00 with an 8 hour gap means 15:00.",
    fields: [num("bed", "Bedtime hour", 23, "", 0, 23, 1), num("gap", "Hours before bed", 8, "h", 1, 14, 1)],
    solve(i) {
      let hour = n(i, "bed") - n(i, "gap");
      if (hour < 0) hour += 24;
      return [{ label: "Stop by", value: `${String(Math.floor(hour)).padStart(2, "0")}:00` }];
    },
  },
  {
    slug: "assignment-weight-left",
    title: "Assignment Weight Still Open",
    subject: "Campus",
    category: "productivity",
    summary: "How much of the course is still unmarked, from the weights of the pieces you have already had back.",
    formula: "Left = 100 − sum of weights already returned.",
    example: "A 20% essay and a 30% midterm returned means 50% of the course is still open.",
    fields: [num("a", "First returned weight", 20, "%", 0, 100, 1), num("b", "Second", 30, "%", 0, 100, 1), num("c", "Third", 0, "%", 0, 100, 1)],
    solve: (i) => [numResult("Still open", 100 - n(i, "a") - n(i, "b") - n(i, "c"), 0, "%")],
  },
  {
    slug: "clock-angle",
    title: "Angle Between Clock Hands",
    subject: "Maths",
    category: "productivity",
    summary: "The smaller angle between the hour and minute hands.",
    formula: "Angle = |30H − 5.5M|. If that is over 180, use 360 minus it.",
    example: "At 3:00 the angle is 90 degrees.",
    fields: [num("h", "Hour", 3, "", 0, 12, 1), num("m", "Minute", 0, "", 0, 59, 1)],
    solve(i) {
      const raw = Math.abs(30 * (n(i, "h") % 12) - 5.5 * n(i, "m"));
      return [numResult("Smaller angle", Math.min(raw, 360 - raw), 1, "°")];
    },
  },
  {
    slug: "map-scale",
    title: "Map Scale Distance",
    subject: "Maths",
    category: "productivity",
    summary: "Real distance from a map measurement. A scale of 1:50000 means 1 cm on the map is 50000 cm on the ground.",
    formula: "Kilometres = cm on the map × scale / 100000.",
    example: "4 cm on a 1:50000 map is 2 km.",
    fields: [num("cm", "Centimetres on the map", 4, "cm", 0), num("scale", "Scale denominator", 50000, "", 1)],
    solve: (i) => [numResult("Ground distance", (n(i, "cm") * n(i, "scale")) / 100000, 2, " km")],
  },
  {
    slug: "unit-price",
    title: "Unit Price",
    subject: "Campus",
    category: "financial",
    summary: "Price per unit so two packs can be compared. Use the same unit for both, such as per 100 g or per sheet.",
    formula: "Unit price = price / quantity.",
    example: "₹45 for 300 g is ₹0.15 per gram, or ₹15 per 100 g.",
    fields: [num("price", "Price", 45, "₹", 0), num("qty", "Quantity", 300, "", 0.0001)],
    solve: (i) => [numResult("Price per unit", n(i, "price") / n(i, "qty"), 3, " ₹"), numResult("Price per 100 units", (n(i, "price") / n(i, "qty")) * 100, 2, " ₹")],
  },
  {
    slug: "pages-per-day",
    title: "Pages per Day",
    subject: "Writing",
    category: "productivity",
    summary: "Pages you need to read each day to finish a book before a date you count in days.",
    formula: "Pages a day = ceil(pages left / days).",
    example: "240 pages and 12 days is 20 pages a day.",
    fields: [num("pages", "Pages left", 240, "", 0), num("days", "Days", 12, "", 1)],
    solve: (i) => [numResult("Pages a day", Math.ceil(n(i, "pages") / n(i, "days")), 0)],
  },
  {
    slug: "group-mark-split",
    title: "Group Mark Split",
    subject: "Marks",
    category: "productivity",
    summary: "If a group mark is shared in proportion to the work shares you agree, this is each person's mark. Shares should add to 100.",
    formula: "Your marks = group mark × your share.",
    example: "A group score of 40, and you did 50% of the work, is 20 marks.",
    fields: [num("mark", "Group mark", 40, "", 0), num("share", "Your share of the work", 50, "%", 0, 100, 1)],
    solve: (i) => [numResult("Your marks", n(i, "mark") * (n(i, "share") / 100), 1)],
  },
  {
    slug: "class-average-target",
    title: "What the Class Average Needs",
    subject: "Statistics",
    category: "productivity",
    summary: "The score the next test needs so that a running average hits a target. Useful when a teacher says the classwork average must reach a number.",
    formula: "Needed = target × tests so far including this one − sum of scores so far.",
    example: "Scores 70 and 80, target average 75 over 3 tests. The third score must be 75.",
    fields: [num("sum", "Sum of scores so far", 150, "", 0), num("done", "Tests so far", 2, "", 0, 20, 1), num("target", "Target average", 75, "", 0, 100, 0.5)],
    solve: (i) => [numResult("Needed on the next test", n(i, "target") * (n(i, "done") + 1) - n(i, "sum"), 1)],
  },
  {
    slug: "binary-addition-check",
    title: "Binary Addition Check",
    subject: "Computer science",
    category: "developer",
    summary: "Adds two binary numbers you type and shows the binary sum, so you can mark your own working.",
    formula: "Convert, add, convert back.",
    example: "101 + 11 = 1000.",
    fields: [text("a", "First binary", "101"), text("b", "Second binary", "11")],
    solve(i) {
      const a = parseInt(s(i, "a").trim(), 2);
      const b = parseInt(s(i, "b").trim(), 2);
      if (!Number.isFinite(a) || !Number.isFinite(b)) return [{ label: "Sum", value: "Type digits 0 and 1 only" }];
      return [{ label: "Sum", value: (a + b).toString(2) }, { label: "Decimal", value: String(a + b) }];
    },
  },
  {
    slug: "poster-bleed",
    title: "Poster Bleed",
    subject: "Design",
    category: "design",
    summary: "The file size when a printer asks for bleed on every side, added to the trim size.",
    formula: "File width = trim width + 2 × bleed.",
    example: "A 1000 × 1400 trim with 3 mm bleed is 1006 × 1406 in the same unit.",
    fields: [num("w", "Trim width", 210, "mm", 1), num("h", "Trim height", 297, "mm", 1), num("bleed", "Bleed", 3, "mm", 0)],
    solve: (i) => [{ label: "File size", value: `${fmt(n(i, "w") + 2 * n(i, "bleed"), 0)} × ${fmt(n(i, "h") + 2 * n(i, "bleed"), 0)}` }],
  },
  {
    slug: "reference-word-count",
    title: "Reference Word Count",
    subject: "Writing",
    category: "productivity",
    summary: "Words in a reference list, kept separate from the essay count when a department says references are extra.",
    formula: "Words = whitespace-separated words in the box.",
    example: "A three-line reference list might be 24 words, which you then subtract from a portal that counted them.",
    fields: [text("refs", "Reference list", "Sharma, A. (2024). Attendance rules. College handbook.")],
    solve: (i) => [{ label: "Words", value: fmt(s(i, "refs").trim().split(/\s+/).filter(Boolean).length, 0) }],
  },
  {
    slug: "late-submission-penalty",
    title: "Late Submission Penalty",
    subject: "Marks",
    category: "productivity",
    summary: "The mark after a per-day late penalty, with a floor at zero. It uses the rule you type, not a hidden college rule.",
    formula: "Result = max(0, mark − days × penalty per day).",
    example: "A 70 with 2 days late at 5 marks a day becomes 60.",
    fields: [num("mark", "Mark before the penalty", 70, "", 0, 100, 0.5), num("days", "Days late", 2, "", 0, 30, 1), num("each", "Marks lost per day", 5, "", 0, 50, 0.5)],
    solve: (i) => [numResult("Mark after the penalty", Math.max(0, n(i, "mark") - n(i, "days") * n(i, "each")), 1)],
  },
  {
    slug: "lab-partner-rotation",
    title: "Lab Partner Rotation",
    subject: "Campus",
    category: "productivity",
    summary: "Which partner number you have this week if the class rotates by one seat each week.",
    formula: "Partner = ((your number + week − 2) mod class size) + 1.",
    example: "You are 3 in a class of 20. In week 1 your partner index is 3. In week 2 it is 4.",
    fields: [num("me", "Your number", 3, "", 1, 80, 1), num("size", "Class size", 20, "", 2, 80, 1), num("week", "Week", 2, "", 1, 30, 1)],
    solve: (i) => [numResult("Partner number", ((n(i, "me") + n(i, "week") - 2) % n(i, "size")) + 1, 0)],
  },
  {
    slug: "hex-to-rgb-class",
    title: "Hex to RGB for Class",
    subject: "Design",
    category: "design",
    summary: "Splits a hex colour into red, green, and blue from 0 to 255.",
    formula: "Each pair of hex digits is one channel.",
    example: "#3366ff is 51, 102, 255.",
    fields: [text("hex", "Hex", "#3366ff")],
    solve(i) {
      const raw = s(i, "hex").trim().replace("#", "");
      const full = raw.length === 3 ? raw.split("").map((ch) => ch + ch).join("") : raw;
      if (!/^[0-9a-fA-F]{6}$/.test(full)) return [{ label: "RGB", value: "Use a 3-digit or 6-digit hex colour" }];
      const rgb = [0, 2, 4].map((start) => parseInt(full.slice(start, start + 2), 16));
      return [{ label: "RGB", value: rgb.join(", ") }];
    },
  },
  {
    slug: "not-gate",
    title: "NOT Gate",
    subject: "Computer science",
    category: "developer",
    summary: "Flips a single bit. 0 becomes 1 and 1 becomes 0.",
    formula: "NOT 0 = 1. NOT 1 = 0.",
    example: "NOT 1 is 0.",
    fields: [num("a", "Input", 1, "", 0, 1, 1)],
    solve: (i) => [{ label: "NOT", value: n(i, "a") === 1 ? "0" : "1" }],
  },
  {
    slug: "nand-gate",
    title: "NAND Gate",
    subject: "Computer science",
    category: "developer",
    summary: "NOT AND. The output is 0 only when both inputs are 1.",
    formula: "NAND is the opposite of AND.",
    example: "1 NAND 1 is 0. 1 NAND 0 is 1.",
    fields: [num("a", "A", 1, "", 0, 1, 1), num("b", "B", 1, "", 0, 1, 1)],
    solve: (i) => [{ label: "NAND", value: n(i, "a") === 1 && n(i, "b") === 1 ? "0" : "1" }],
  },
  {
    slug: "percentage-point-gap",
    title: "Percentage-Point Gap",
    subject: "Marks",
    category: "productivity",
    summary: "The gap between two percentages in percentage points, which is a subtraction, not a relative percentage change.",
    formula: "Gap = first − second.",
    example: "82% and 75% are 7 percentage points apart.",
    fields: [num("a", "First percentage", 82, "%", 0, 100, 0.1), num("b", "Second percentage", 75, "%", 0, 100, 0.1)],
    solve: (i) => [numResult("Percentage points", n(i, "a") - n(i, "b"), 1)],
  },
  {
    slug: "reading-list-days",
    title: "Reading List Days",
    subject: "Writing",
    category: "productivity",
    summary: "Days to finish a reading list when you know the pages and how many pages you read on a study day.",
    formula: "Days = ceil(pages / pages per study day).",
    example: "360 pages at 30 pages a day is 12 days.",
    fields: [num("pages", "Pages on the list", 360, "", 1), num("pace", "Pages on a study day", 30, "", 1)],
    solve: (i) => [numResult("Study days", Math.ceil(n(i, "pages") / n(i, "pace")), 0)],
  },
  {
    slug: "point-to-pixel",
    title: "Points to Pixels",
    subject: "Design",
    category: "design",
    summary: "Converts a print point size to CSS pixels. One point is 1/72 inch, and a CSS pixel is 1/96 inch.",
    formula: "Pixels = points × 96 / 72.",
    example: "12 pt is 16 px.",
    fields: [num("pt", "Points", 12, "pt", 1, 96, 0.5)],
    solve: (i) => [numResult("Pixels", (n(i, "pt") * 96) / 72, 2, " px")],
  },
];
