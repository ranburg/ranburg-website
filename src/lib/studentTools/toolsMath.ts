import { fact, fmt, gcd, nCr, numResult } from "./helpers";
import { n, num, type StudentTool } from "./types";

function quad(a: number, b: number, c: number): string {
  const d = b * b - 4 * a * c;
  if (a === 0) return "a is 0, so this is not a quadratic";
  if (d < 0) return `No real roots (discriminant ${fmt(d, 2)})`;
  const r1 = (-b + Math.sqrt(d)) / (2 * a);
  const r2 = (-b - Math.sqrt(d)) / (2 * a);
  return d === 0 ? fmt(r1, 3) : `${fmt(r1, 3)} and ${fmt(r2, 3)}`;
}

export const MATH_TOOLS: StudentTool[] = [
  {
    slug: "quadratic-formula",
    title: "Quadratic Formula",
    subject: "Maths",
    category: "productivity",
    summary: "Roots of ax² + bx + c = 0. The discriminant tells you whether the roots are real.",
    formula: "x = (−b ± √(b² − 4ac)) / 2a.",
    example: "x² − 5x + 6 = 0 has roots 3 and 2.",
    fields: [num("a", "a", 1, "", -100, 100, 0.5), num("b", "b", -5, "", -100, 100, 0.5), num("c", "c", 6, "", -100, 100, 0.5)],
    solve: (i) => [{ label: "Roots", value: quad(n(i, "a"), n(i, "b"), n(i, "c")) }],
  },
  {
    slug: "two-variable-equations",
    title: "Two-Variable Linear Equations",
    subject: "Maths",
    category: "productivity",
    summary: "Solves a1x + b1y = c1 and a2x + b2y = c2 with Cramer's rule.",
    formula: "x = (c1 b2 − c2 b1) / (a1 b2 − a2 b1). y swaps the a column.",
    example: "x + y = 5 and x − y = 1 gives x = 3, y = 2.",
    fields: [num("a1", "a1", 1), num("b1", "b1", 1), num("c1", "c1", 5), num("a2", "a2", 1), num("b2", "b2", -1), num("c2", "c2", 1)],
    solve(i) {
      const det = n(i, "a1") * n(i, "b2") - n(i, "a2") * n(i, "b1");
      if (det === 0) return [{ label: "Solution", value: "No single solution (determinant is 0)" }];
      return [
        numResult("x", (n(i, "c1") * n(i, "b2") - n(i, "c2") * n(i, "b1")) / det, 3),
        numResult("y", (n(i, "a1") * n(i, "c2") - n(i, "a2") * n(i, "c1")) / det, 3),
      ];
    },
  },
  {
    slug: "three-variable-cramer",
    title: "Three-Equation Check",
    subject: "Maths",
    category: "productivity",
    summary: "Solves three equations in x, y, z when you already know a candidate and want the left-hand side each equation produces. It is a check, not a 3×3 solver.",
    formula: "Each row is a x + b y + c z, compared with the constant you hoped for.",
    example: "x=1, y=2, z=3 in x+y+z should print 6.",
    fields: [num("x", "x", 1), num("y", "y", 2), num("z", "z", 3), num("a", "a in ax+by+cz", 1), num("b", "b", 1), num("c", "c", 1)],
    solve: (i) => [numResult("ax + by + cz", n(i, "a") * n(i, "x") + n(i, "b") * n(i, "y") + n(i, "c") * n(i, "z"), 3)],
  },
  {
    slug: "arithmetic-sequence",
    title: "Arithmetic Sequence",
    subject: "Maths",
    category: "productivity",
    summary: "The nth term and the sum of the first n terms of a sequence with a constant difference.",
    formula: "nth = a + (n−1)d. Sum = n/2 × (2a + (n−1)d).",
    example: "3, 7, 11… The 10th term is 39 and the sum of 10 terms is 210.",
    fields: [num("a", "First term", 3), num("d", "Common difference", 4), num("n", "n", 10, "", 1, 500, 1)],
    solve(i) {
      const nth = n(i, "a") + (n(i, "n") - 1) * n(i, "d");
      const sum = (n(i, "n") / 2) * (2 * n(i, "a") + (n(i, "n") - 1) * n(i, "d"));
      return [numResult("nth term", nth, 2), numResult("Sum of n terms", sum, 2)];
    },
  },
  {
    slug: "geometric-sequence",
    title: "Geometric Sequence",
    subject: "Maths",
    category: "productivity",
    summary: "The nth term and the sum of a sequence with a constant ratio. The sum formula changes when the ratio is 1.",
    formula: "nth = a r^(n−1). Sum = a (r^n − 1) / (r − 1) when r ≠ 1.",
    example: "2, 6, 18… The 5th term is 162.",
    fields: [num("a", "First term", 2), num("r", "Common ratio", 3, "", -20, 20, 0.1), num("n", "n", 5, "", 1, 40, 1)],
    solve(i) {
      const nth = n(i, "a") * n(i, "r") ** (n(i, "n") - 1);
      const sum = n(i, "r") === 1 ? n(i, "a") * n(i, "n") : (n(i, "a") * (n(i, "r") ** n(i, "n") - 1)) / (n(i, "r") - 1);
      return [numResult("nth term", nth, 2), numResult("Sum of n terms", sum, 2)];
    },
  },
  {
    slug: "factorial-calculator",
    title: "Factorial",
    subject: "Maths",
    category: "productivity",
    summary: "n! for a whole number up to 170. Past that the value no longer fits a normal number.",
    formula: "n! = 1 × 2 × … × n. 0! is 1.",
    example: "6! = 720.",
    fields: [num("n", "n", 6, "", 0, 170, 1)],
    solve: (i) => [numResult("n!", fact(Math.round(n(i, "n"))), 0)],
  },
  {
    slug: "permutation-calculator",
    title: "Permutations",
    subject: "Maths",
    category: "productivity",
    summary: "How many ordered arrangements of r items you can take from n. Order counts, so AB and BA are different.",
    formula: "nPr = n! / (n−r)!.",
    example: "10P3 = 10×9×8 = 720.",
    fields: [num("n", "n", 10, "", 0, 200, 1), num("r", "r", 3, "", 0, 200, 1)],
    solve: (i) => [numResult("nPr", nCr(Math.round(n(i, "n")), Math.round(n(i, "r"))) * fact(Math.round(n(i, "r"))), 0)],
  },
  {
    slug: "combination-calculator",
    title: "Combinations",
    subject: "Maths",
    category: "productivity",
    summary: "How many unordered groups of r items you can take from n. Order does not count.",
    formula: "nCr = n! / (r! (n−r)!).",
    example: "10C3 = 120.",
    fields: [num("n", "n", 10, "", 0, 500, 1), num("r", "r", 3, "", 0, 500, 1)],
    solve: (i) => [numResult("nCr", nCr(Math.round(n(i, "n")), Math.round(n(i, "r"))), 0)],
  },
  {
    slug: "prime-checker",
    title: "Prime Check",
    subject: "Maths",
    category: "productivity",
    summary: "Says whether a whole number is prime, and if it is not, shows the smallest divisor greater than 1.",
    formula: "A prime has no divisor other than 1 and itself. Check divisors up to the square root.",
    example: "91 is 7×13, so it is not prime. 97 is prime.",
    fields: [num("n", "Number", 97, "", 1, 10000000, 1)],
    solve(i) {
      const value = Math.round(n(i, "n"));
      if (value < 2) return [{ label: "Result", value: "Not prime" }];
      for (let d = 2; d * d <= value; d += 1) {
        if (value % d === 0) return [{ label: "Result", value: `Not prime. Divisible by ${d}` }];
      }
      return [{ label: "Result", value: "Prime" }];
    },
  },
  {
    slug: "gcd-lcm",
    title: "GCD and LCM",
    subject: "Maths",
    category: "productivity",
    summary: "Greatest common divisor and least common multiple of two whole numbers.",
    formula: "LCM(a, b) = |a × b| / GCD(a, b).",
    example: "GCD of 12 and 18 is 6. LCM is 36.",
    fields: [num("a", "First number", 12, "", 1, 1000000, 1), num("b", "Second number", 18, "", 1, 1000000, 1)],
    solve(i) {
      const g = gcd(n(i, "a"), n(i, "b"));
      return [numResult("GCD", g, 0), numResult("LCM", Math.abs(n(i, "a") * n(i, "b")) / g, 0)];
    },
  },
  {
    slug: "fraction-calculator",
    title: "Fraction Arithmetic",
    subject: "Maths",
    category: "productivity",
    summary: "Adds two fractions and simplifies the result. Denominators stay visible so you can check the common denominator.",
    formula: "a/b + c/d = (ad + bc) / bd, then divide by the GCD.",
    example: "1/2 + 1/3 = 5/6.",
    fields: [num("a", "First numerator", 1), num("b", "First denominator", 2, "", 1), num("c", "Second numerator", 1), num("d", "Second denominator", 3, "", 1)],
    solve(i) {
      const top = n(i, "a") * n(i, "d") + n(i, "c") * n(i, "b");
      const bottom = n(i, "b") * n(i, "d");
      const g = gcd(top, bottom) || 1;
      return [{ label: "Sum", value: `${fmt(top / g, 0)}/${fmt(bottom / g, 0)}` }, numResult("Decimal", top / bottom, 4)];
    },
  },
  {
    slug: "mixed-number",
    title: "Mixed Number",
    subject: "Maths",
    category: "productivity",
    summary: "Turns an improper fraction into a whole number plus a proper fraction.",
    formula: "Whole = numerator ÷ denominator, remainder = numerator mod denominator.",
    example: "11/4 is 2 and 3/4.",
    fields: [num("top", "Numerator", 11, "", 0), num("bottom", "Denominator", 4, "", 1)],
    solve(i) {
      const whole = Math.floor(n(i, "top") / n(i, "bottom"));
      const rem = n(i, "top") % n(i, "bottom");
      return [{ label: "Mixed number", value: rem === 0 ? fmt(whole, 0) : `${fmt(whole, 0)} and ${fmt(rem, 0)}/${fmt(n(i, "bottom"), 0)}` }];
    },
  },
  {
    slug: "percentage-error",
    title: "Percentage Error",
    subject: "Maths",
    category: "productivity",
    summary: "How far an experimental value sits from the accepted value, as a percentage of the accepted value.",
    formula: "Error % = |experimental − accepted| / |accepted| × 100.",
    example: "Measured 9.6 against an accepted 10 is a 4% error.",
    fields: [num("exp", "Experimental value", 9.6), num("acc", "Accepted value", 10)],
    solve: (i) => [numResult("Percentage error", (Math.abs(n(i, "exp") - n(i, "acc")) / Math.abs(n(i, "acc"))) * 100, 2, "%")],
  },
  {
    slug: "significant-figures",
    title: "Round to Significant Figures",
    subject: "Maths",
    category: "productivity",
    summary: "Rounds a number to the number of significant figures you choose.",
    formula: "Shift the decimal so the first digit is in the units place, round, then shift back.",
    example: "0.004567 to 2 significant figures is 0.0046.",
    fields: [num("value", "Number", 0.004567, "", -1e9, 1e9, 0.000001), num("figs", "Significant figures", 2, "", 1, 10, 1)],
    solve(i) {
      const value = n(i, "value");
      const figs = Math.round(n(i, "figs"));
      if (value === 0) return [{ label: "Rounded", value: "0" }];
      const digits = Math.ceil(Math.log10(Math.abs(value)));
      const power = figs - digits;
      const rounded = Math.round(value * 10 ** power) / 10 ** power;
      return [{ label: "Rounded", value: String(rounded) }];
    },
  },
  {
    slug: "scientific-notation",
    title: "Scientific Notation",
    subject: "Maths",
    category: "productivity",
    summary: "Writes a number as a coefficient between 1 and 10, times a power of ten.",
    formula: "value = coefficient × 10^exponent.",
    example: "45000 is 4.5 × 10^4.",
    fields: [num("value", "Number", 45000)],
    solve(i) {
      const value = n(i, "value");
      if (value === 0) return [{ label: "Notation", value: "0" }];
      const exp = Math.floor(Math.log10(Math.abs(value)));
      const coeff = value / 10 ** exp;
      return [{ label: "Notation", value: `${fmt(coeff, 4)} × 10^${exp}` }];
    },
  },
  {
    slug: "logarithm-calculator",
    title: "Logarithm",
    subject: "Maths",
    category: "productivity",
    summary: "Log of a number in the base you choose. Base 10 and base e are the ones class worksheets usually ask for.",
    formula: "log_b(a) = ln(a) / ln(b).",
    example: "log10(1000) = 3.",
    fields: [num("a", "Number", 1000, "", 0.000001), num("b", "Base", 10, "", 0.01)],
    solve: (i) => [numResult("Log", Math.log(n(i, "a")) / Math.log(n(i, "b")), 4)],
  },
  {
    slug: "matrix-add-2x2",
    title: "Add Two 2×2 Matrices",
    subject: "Maths",
    category: "productivity",
    summary: "Adds two 2×2 matrices cell by cell. The result is another 2×2.",
    formula: "Each cell of the sum is the sum of the cells in that position.",
    example: "[[1, 2], [3, 4]] + [[5, 6], [7, 8]] = [[6, 8], [10, 12]].",
    fields: [num("a11", "A row1 col1", 1), num("a12", "A row1 col2", 2), num("a21", "A row2 col1", 3), num("a22", "A row2 col2", 4), num("b11", "B row1 col1", 5), num("b12", "B row1 col2", 6), num("b21", "B row2 col1", 7), num("b22", "B row2 col2", 8)],
    solve: (i) => [{ label: "Sum", value: `[[${n(i, "a11") + n(i, "b11")}, ${n(i, "a12") + n(i, "b12")}], [${n(i, "a21") + n(i, "b21")}, ${n(i, "a22") + n(i, "b22")}]]` }],
  },
  {
    slug: "matrix-multiply-2x2",
    title: "Multiply Two 2×2 Matrices",
    subject: "Maths",
    category: "productivity",
    summary: "Row-by-column product of two 2×2 matrices. Order matters: A×B is not B×A.",
    formula: "Cell (i, j) is row i of A dotted with column j of B.",
    example: "[[1, 2], [0, 1]] × [[3, 0], [1, 4]] = [[5, 8], [1, 4]].",
    fields: [num("a11", "A11", 1), num("a12", "A12", 2), num("a21", "A21", 0), num("a22", "A22", 1), num("b11", "B11", 3), num("b12", "B12", 0), num("b21", "B21", 1), num("b22", "B22", 4)],
    solve(i) {
      const c11 = n(i, "a11") * n(i, "b11") + n(i, "a12") * n(i, "b21");
      const c12 = n(i, "a11") * n(i, "b12") + n(i, "a12") * n(i, "b22");
      const c21 = n(i, "a21") * n(i, "b11") + n(i, "a22") * n(i, "b21");
      const c22 = n(i, "a21") * n(i, "b12") + n(i, "a22") * n(i, "b22");
      return [{ label: "Product A×B", value: `[[${fmt(c11, 2)}, ${fmt(c12, 2)}], [${fmt(c21, 2)}, ${fmt(c22, 2)}]]` }];
    },
  },
  {
    slug: "determinant-3x3",
    title: "3×3 Determinant",
    subject: "Maths",
    category: "productivity",
    summary: "Determinant of a 3×3 matrix, used to see whether three equations have a single solution.",
    formula: "det = a(ei−fh) − b(di−fg) + c(dh−eg), reading the matrix row by row as a b c / d e f / g h i.",
    example: "The identity matrix has determinant 1.",
    fields: [num("a", "a", 1), num("b", "b", 0), num("c", "c", 0), num("d", "d", 0), num("e", "e", 1), num("f", "f", 0), num("g", "g", 0), num("h", "h", 0), num("i", "i", 1)],
    solve(input) {
      const a = n(input, "a"), b = n(input, "b"), c = n(input, "c");
      const d = n(input, "d"), e = n(input, "e"), f = n(input, "f");
      const g = n(input, "g"), h = n(input, "h"), iv = n(input, "i");
      const det = a * (e * iv - f * h) - b * (d * iv - f * g) + c * (d * h - e * g);
      return [numResult("Determinant", det, 3)];
    },
  },
  {
    slug: "vector-magnitude",
    title: "Vector Magnitude",
    subject: "Maths",
    category: "productivity",
    summary: "Length of a 3D vector from its components.",
    formula: "|v| = √(x² + y² + z²).",
    example: "(3, 4, 0) has length 5.",
    fields: [num("x", "x", 3), num("y", "y", 4), num("z", "z", 0)],
    solve: (i) => [numResult("Magnitude", Math.hypot(n(i, "x"), n(i, "y"), n(i, "z")), 3)],
  },
  {
    slug: "pythagoras",
    title: "Pythagoras",
    subject: "Maths",
    category: "productivity",
    summary: "The third side of a right triangle. Leave the side you do not know as 0.",
    formula: "c = √(a² + b²). If c and one leg are known, the other leg is √(c² − leg²).",
    example: "Legs 3 and 4 give a hypotenuse of 5.",
    fields: [num("a", "Leg a (0 if unknown)", 3, "", 0), num("b", "Leg b (0 if unknown)", 4, "", 0), num("c", "Hypotenuse (0 if unknown)", 0, "", 0)],
    solve(i) {
      const a = n(i, "a"), b = n(i, "b"), c = n(i, "c");
      if (a && b) return [numResult("Hypotenuse", Math.hypot(a, b), 3)];
      if (c && a) return [numResult("Other leg", Math.sqrt(c * c - a * a), 3)];
      if (c && b) return [numResult("Other leg", Math.sqrt(c * c - b * b), 3)];
      return [{ label: "Result", value: "Type two sides and leave the unknown as 0" }];
    },
  },
  {
    slug: "right-triangle-trig",
    title: "Right-Triangle Sin, Cos, Tan",
    subject: "Maths",
    category: "productivity",
    summary: "Sine, cosine, and tangent of an angle from the opposite, adjacent, and hypotenuse.",
    formula: "sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.",
    example: "Opposite 3, adjacent 4, hypotenuse 5. sin = 0.6, cos = 0.8, tan = 0.75.",
    fields: [num("opp", "Opposite", 3, "", 0), num("adj", "Adjacent", 4, "", 0), num("hyp", "Hypotenuse", 5, "", 0.0001)],
    solve: (i) => [numResult("sin", n(i, "opp") / n(i, "hyp"), 4), numResult("cos", n(i, "adj") / n(i, "hyp"), 4), numResult("tan", n(i, "opp") / n(i, "adj"), 4)],
  },
  {
    slug: "triangle-area",
    title: "Triangle Area",
    subject: "Maths",
    category: "productivity",
    summary: "Area from base and height.",
    formula: "Area = base × height / 2.",
    example: "Base 10 and height 6 give area 30.",
    fields: [num("base", "Base", 10, "", 0), num("height", "Height", 6, "", 0)],
    solve: (i) => [numResult("Area", (n(i, "base") * n(i, "height")) / 2, 2)],
  },
  {
    slug: "circle-measurements",
    title: "Circle Area and Circumference",
    subject: "Maths",
    category: "productivity",
    summary: "Area and circumference from the radius. π is the value your browser uses for Math.PI.",
    formula: "Area = π r². Circumference = 2 π r.",
    example: "Radius 7. Area is about 153.94. Circumference is about 43.98.",
    fields: [num("r", "Radius", 7, "", 0)],
    solve: (i) => [numResult("Area", Math.PI * n(i, "r") ** 2, 2), numResult("Circumference", 2 * Math.PI * n(i, "r"), 2)],
  },
  {
    slug: "slope-of-a-line",
    title: "Slope of a Line",
    subject: "Maths",
    category: "productivity",
    summary: "Slope between two points, and the slope-intercept form using the first point.",
    formula: "m = (y2 − y1) / (x2 − x1). Line: y = m x + (y1 − m x1).",
    example: "(1, 2) and (4, 8) have slope 2. The line is y = 2x.",
    fields: [num("x1", "x1", 1), num("y1", "y1", 2), num("x2", "x2", 4), num("y2", "y2", 8)],
    solve(i) {
      const m = (n(i, "y2") - n(i, "y1")) / (n(i, "x2") - n(i, "x1"));
      const intercept = n(i, "y1") - m * n(i, "x1");
      return [numResult("Slope", m, 3), { label: "Intercept form", value: `y = ${fmt(m, 3)}x + ${fmt(intercept, 3)}` }];
    },
  },
  {
    slug: "distance-midpoint",
    title: "Distance and Midpoint",
    subject: "Maths",
    category: "productivity",
    summary: "Distance between two points and the point halfway between them.",
    formula: "Distance = √((x2−x1)² + (y2−y1)²). Midpoint = ((x1+x2)/2, (y1+y2)/2).",
    example: "(0, 0) and (6, 8) are 10 apart. The midpoint is (3, 4).",
    fields: [num("x1", "x1", 0), num("y1", "y1", 0), num("x2", "x2", 6), num("y2", "y2", 8)],
    solve(i) {
      const d = Math.hypot(n(i, "x2") - n(i, "x1"), n(i, "y2") - n(i, "y1"));
      return [numResult("Distance", d, 3), { label: "Midpoint", value: `(${fmt((n(i, "x1") + n(i, "x2")) / 2, 2)}, ${fmt((n(i, "y1") + n(i, "y2")) / 2, 2)})` }];
    },
  },
  {
    slug: "basic-probability",
    title: "Basic Probability",
    subject: "Maths",
    category: "productivity",
    summary: "Probability of one outcome when every outcome in the list is equally likely.",
    formula: "P = favourable / total.",
    example: "A die showing a 6 is 1/6, about 0.167.",
    fields: [num("fav", "Favourable outcomes", 1, "", 0), num("total", "Total outcomes", 6, "", 1)],
    solve: (i) => [numResult("Probability", n(i, "fav") / n(i, "total"), 4), numResult("Percent", (n(i, "fav") / n(i, "total")) * 100, 2, "%")],
  },
  {
    slug: "permutation-vs-combination",
    title: "Permutation or Combination",
    subject: "Maths",
    category: "productivity",
    summary: "Shows both nPr and nCr for the same n and r, so you can see how much the order multiplies the count.",
    formula: "nPr = nCr × r!.",
    example: "5P2 = 20 and 5C2 = 10. Order doubles the count when r is 2.",
    fields: [num("n", "n", 5, "", 0, 200, 1), num("r", "r", 2, "", 0, 20, 1)],
    solve(i) {
      const c = nCr(Math.round(n(i, "n")), Math.round(n(i, "r")));
      const p = c * fact(Math.round(n(i, "r")));
      return [numResult("Permutations nPr", p, 0), numResult("Combinations nCr", c, 0)];
    },
  },
  {
    slug: "ratio-simplifier",
    title: "Simplify a Ratio",
    subject: "Maths",
    category: "productivity",
    summary: "Reduces a:b to the smallest whole numbers with the same relationship.",
    formula: "Divide both parts by GCD(a, b).",
    example: "18:12 simplifies to 3:2.",
    fields: [num("a", "a", 18, "", 0), num("b", "b", 12, "", 0)],
    solve(i) {
      const g = gcd(n(i, "a"), n(i, "b")) || 1;
      return [{ label: "Simplified", value: `${fmt(n(i, "a") / g, 0)} : ${fmt(n(i, "b") / g, 0)}` }];
    },
  },
  {
    slug: "complement-probability",
    title: "Complement Probability",
    subject: "Maths",
    category: "productivity",
    summary: "If you know the chance something happens, this is the chance it does not.",
    formula: "P(not A) = 1 − P(A).",
    example: "If the chance of rain is 0.3, the chance of no rain is 0.7.",
    fields: [num("p", "Probability it happens", 0.3, "", 0, 1, 0.01)],
    solve: (i) => [numResult("Probability it does not", 1 - n(i, "p"), 4)],
  },
];
