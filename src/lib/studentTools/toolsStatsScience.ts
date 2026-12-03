import { numbersIn, numResult } from "./helpers";
import { fmt, n, num, text, type StudentTool } from "./types";

function mean(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / (values.length || NaN);
}

export const STATS_SCIENCE_TOOLS: StudentTool[] = [
  {
    slug: "mean-median-mode",
    title: "Mean, Median, and Mode",
    subject: "Statistics",
    category: "productivity",
    summary: "Three different centres of a list. Paste one number per line. If every value appears once, the mode is reported as none.",
    formula: "Mean is the average. Median is the middle after sorting. Mode is the most frequent value.",
    example: "1, 2, 2, 9. Mean 3.5, median 2, mode 2.",
    fields: [text("data", "Numbers, one per line", "1\n2\n2\n9")],
    solve(i) {
      const values = numbersIn(String(i.data ?? "")).sort((a, b) => a - b);
      const mid = values.length ? (values.length % 2 ? values[(values.length - 1) / 2] : (values[values.length / 2 - 1] + values[values.length / 2]) / 2) : NaN;
      const counts = new Map<number, number>();
      values.forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1));
      let mode = NaN;
      let best = 1;
      counts.forEach((count, value) => {
        if (count > best) {
          best = count;
          mode = value;
        }
      });
      return [numResult("Mean", mean(values), 2), numResult("Median", mid, 2), { label: "Mode", value: Number.isFinite(mode) ? fmt(mode, 2) : "No repeated value" }];
    },
  },
  {
    slug: "standard-deviation",
    title: "Standard Deviation",
    subject: "Statistics",
    category: "productivity",
    summary: "Sample standard deviation, the one school worksheets use when the list is a sample rather than every member of a population.",
    formula: "s = √( Σ(x − mean)² / (n − 1) ).",
    example: "2, 4, 4, 4, 5, 5, 7, 9. The sample standard deviation is about 2.14.",
    fields: [text("data", "Numbers, one per line", "2\n4\n4\n4\n5\n5\n7\n9")],
    solve(i) {
      const values = numbersIn(String(i.data ?? ""));
      const avg = mean(values);
      const variance = values.reduce((sum, value) => sum + (value - avg) ** 2, 0) / (values.length - 1);
      return [numResult("Sample standard deviation", Math.sqrt(variance), 3), numResult("Mean", avg, 2)];
    },
  },
  {
    slug: "variance-calculator",
    title: "Variance",
    subject: "Statistics",
    category: "productivity",
    summary: "Sample variance of a list. It is the square of the sample standard deviation.",
    formula: "s² = Σ(x − mean)² / (n − 1).",
    example: "The list 2, 4, 6 has mean 4 and sample variance 4.",
    fields: [text("data", "Numbers, one per line", "2\n4\n6")],
    solve(i) {
      const values = numbersIn(String(i.data ?? ""));
      const avg = mean(values);
      const variance = values.reduce((sum, value) => sum + (value - avg) ** 2, 0) / (values.length - 1);
      return [numResult("Sample variance", variance, 3)];
    },
  },
  {
    slug: "z-score",
    title: "Z-Score",
    subject: "Statistics",
    category: "productivity",
    summary: "How many standard deviations a score sits above or below the class mean.",
    formula: "z = (score − mean) / standard deviation.",
    example: "A 78 in a class with mean 70 and standard deviation 4 has z = 2.",
    fields: [num("score", "Score", 78), num("mean", "Class mean", 70), num("sd", "Standard deviation", 4, "", 0.0001)],
    solve: (i) => [numResult("z", (n(i, "score") - n(i, "mean")) / n(i, "sd"), 3)],
  },
  {
    slug: "percentile-rank",
    title: "Percentile Rank",
    subject: "Statistics",
    category: "productivity",
    summary: "The share of scores in your list that are below the score you are asking about.",
    formula: "Percentile rank = (number of scores below the value) / n × 100.",
    example: "In 10, 20, 30, 40, the value 30 has two scores below it, so the rank is 50.",
    fields: [text("data", "All scores, one per line", "10\n20\n30\n40"), num("value", "Score to rank", 30)],
    solve(i) {
      const values = numbersIn(String(i.data ?? ""));
      const below = values.filter((value) => value < n(i, "value")).length;
      return [numResult("Percentile rank", (below / values.length) * 100, 1, "%")];
    },
  },
  {
    slug: "quartiles-iqr",
    title: "Quartiles and IQR",
    subject: "Statistics",
    category: "productivity",
    summary: "The 25th percentile, the median, the 75th percentile, and the interquartile range of a list.",
    formula: "IQR = Q3 − Q1, using linear positions on the sorted list.",
    example: "1 through 8. Q1 is 2.5, Q3 is 6.5, IQR is 4.",
    fields: [text("data", "Numbers, one per line", "1\n2\n3\n4\n5\n6\n7\n8")],
    solve(i) {
      const values = numbersIn(String(i.data ?? "")).sort((a, b) => a - b);
      const at = (p: number) => {
        const pos = (values.length - 1) * p;
        const lo = Math.floor(pos);
        const hi = Math.ceil(pos);
        return values[lo] + (values[hi] - values[lo]) * (pos - lo);
      };
      const q1 = at(0.25);
      const q3 = at(0.75);
      return [numResult("Q1", q1, 2), numResult("Median", at(0.5), 2), numResult("Q3", q3, 2), numResult("IQR", q3 - q1, 2)];
    },
  },
  {
    slug: "frequency-table",
    title: "Frequency Table",
    subject: "Statistics",
    category: "productivity",
    summary: "Counts how often each number appears. The result lists value and count, most frequent first.",
    formula: "Frequency of x = number of lines equal to x.",
    example: "2, 2, 3, 3, 3 prints 3 × 3 and 2 × 2.",
    fields: [text("data", "Numbers, one per line", "2\n2\n3\n3\n3")],
    solve(i) {
      const counts = new Map<number, number>();
      numbersIn(String(i.data ?? "")).forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1));
      const lines = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([value, count]) => `${fmt(value, 2)} × ${count}`);
      return [{ label: "Counts", value: lines.join(", ") || "—" }];
    },
  },
  {
    slug: "weighted-average-list",
    title: "Weighted Average",
    subject: "Statistics",
    category: "productivity",
    summary: "Average when each value has a weight. Type value, weight on each line.",
    formula: "Average = Σ(value × weight) / Σ weight.",
    example: "80, 2 and 90, 1 average (160+90)/3 = 90.",
    fields: [text("data", "Lines as value, weight", "80, 2\n90, 1")],
    solve(i) {
      let acc = 0;
      let weight = 0;
      String(i.data ?? "")
        .split(/\r?\n/)
        .forEach((line) => {
          const [value, w] = line.split(/[, ]+/).map(Number);
          if (Number.isFinite(value) && Number.isFinite(w)) {
            acc += value * w;
            weight += w;
          }
        });
      return [numResult("Weighted average", weight ? acc / weight : NaN, 2)];
    },
  },
  {
    slug: "normal-probability-z",
    title: "Normal Curve Below a Z",
    subject: "Statistics",
    category: "productivity",
    summary: "Approximate share of a standard normal curve that sits below a z-score. The approximation is Abramowitz and Stegun, accurate to about 0.0001 for class use.",
    formula: "Φ(z) from the error-function approximation. It is not a printed z-table lookup.",
    example: "z = 0 is about 50%. z = 1 is about 84.1%.",
    fields: [num("z", "z-score", 1, "", -4, 4, 0.01)],
    solve(i) {
      const z = n(i, "z");
      const t = 1 / (1 + 0.2316419 * Math.abs(z));
      const d = 0.3989423 * Math.exp((-z * z) / 2);
      const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
      const cdf = z >= 0 ? 1 - p : p;
      return [numResult("Share below this z", cdf * 100, 2, "%")];
    },
  },
  {
    slug: "margin-of-error",
    title: "Margin of Error",
    subject: "Statistics",
    category: "productivity",
    summary: "Rough margin for a yes/no survey at 95% confidence, using the worst-case proportion 0.5.",
    formula: "Margin ≈ 1.96 × √(0.25 / n), as a percentage.",
    example: "400 replies gives a margin of about 4.9 percentage points.",
    fields: [num("n", "Replies", 400, "", 1, 1000000, 1)],
    solve: (i) => [numResult("Margin of error", 1.96 * Math.sqrt(0.25 / n(i, "n")) * 100, 2, " points")],
  },
  {
    slug: "sample-size-estimate",
    title: "Sample Size for a Survey",
    subject: "Statistics",
    category: "productivity",
    summary: "How many replies you need for a chosen margin at 95% confidence, again using proportion 0.5.",
    formula: "n = (1.96² × 0.25) / margin². Margin is a fraction, so 5% is 0.05.",
    example: "A 5 point margin needs about 385 replies.",
    fields: [num("margin", "Margin you can accept", 5, "points", 0.5, 20, 0.5)],
    solve: (i) => [numResult("Replies needed", (1.96 ** 2 * 0.25) / (n(i, "margin") / 100) ** 2, 0)],
  },
  {
    slug: "correlation-two-lists",
    title: "Correlation of Two Lists",
    subject: "Statistics",
    category: "productivity",
    summary: "Pearson correlation for two equal-length lists. 1 means they rise together, −1 means one rises as the other falls.",
    formula: "r = Σ((x−x̄)(y−ȳ)) / √(Σ(x−x̄)² Σ(y−ȳ)²).",
    example: "1,2,3 against 2,4,6 has r = 1.",
    fields: [text("x", "X values, one per line", "1\n2\n3"), text("y", "Y values, one per line", "2\n4\n6")],
    solve(i) {
      const xs = numbersIn(String(i.x ?? ""));
      const ys = numbersIn(String(i.y ?? ""));
      const nLen = Math.min(xs.length, ys.length);
      const mx = mean(xs.slice(0, nLen));
      const my = mean(ys.slice(0, nLen));
      let nume = 0;
      let dx = 0;
      let dy = 0;
      for (let k = 0; k < nLen; k += 1) {
        nume += (xs[k] - mx) * (ys[k] - my);
        dx += (xs[k] - mx) ** 2;
        dy += (ys[k] - my) ** 2;
      }
      return [numResult("r", nume / Math.sqrt(dx * dy), 3), { label: "Pairs used", value: fmt(nLen, 0) }];
    },
  },
  {
    slug: "simple-regression",
    title: "Simple Regression Line",
    subject: "Statistics",
    category: "productivity",
    summary: "The straight line y = mx + c that best fits two equal lists, and the y it predicts for a new x.",
    formula: "m = Σ((x−x̄)(y−ȳ)) / Σ(x−x̄)². c = ȳ − m x̄.",
    example: "Hours 1, 2, 3 and scores 2, 4, 6. The line is y = 2x. At 4 hours it predicts 8.",
    fields: [text("x", "X values", "1\n2\n3"), text("y", "Y values", "2\n4\n6"), num("next", "X to predict", 4)],
    solve(i) {
      const xs = numbersIn(String(i.x ?? ""));
      const ys = numbersIn(String(i.y ?? ""));
      const nLen = Math.min(xs.length, ys.length);
      const mx = mean(xs.slice(0, nLen));
      const my = mean(ys.slice(0, nLen));
      let nume = 0;
      let den = 0;
      for (let k = 0; k < nLen; k += 1) {
        nume += (xs[k] - mx) * (ys[k] - my);
        den += (xs[k] - mx) ** 2;
      }
      const slope = nume / den;
      const intercept = my - slope * mx;
      return [
        { label: "Line", value: `y = ${fmt(slope, 3)}x + ${fmt(intercept, 3)}` },
        numResult("Predicted y", slope * n(i, "next") + intercept, 2),
      ];
    },
  },
  {
    slug: "class-percentile",
    title: "Rank Inside a Class",
    subject: "Statistics",
    category: "productivity",
    summary: "Your place when scores are listed highest first, and the share of the class you scored above. This is your class, not a national rank.",
    formula: "Place = 1 + number of scores strictly above yours.",
    example: "Scores 40, 55, 70 and yours is 55. One person is above you, so you are 2nd of 4.",
    fields: [text("data", "Class scores, including yours", "40\n55\n70"), num("mine", "Your score", 55)],
    solve(i) {
      const values = numbersIn(String(i.data ?? ""));
      const above = values.filter((value) => value > n(i, "mine")).length;
      return [
        { label: "Place", value: `${above + 1} of ${values.length}` },
        numResult("Classmates you scored above", (values.filter((value) => value < n(i, "mine")).length / values.length) * 100, 1, "%"),
      ];
    },
  },
  {
    slug: "grade-from-z",
    title: "Letter from a Z-Score",
    subject: "Statistics",
    category: "productivity",
    summary: "A relative grade from how far a score sits from the class mean. The bands are stated here so a teacher can reject them.",
    formula: "z ≥ 1.5 is A, ≥ 0.5 is B, ≥ −0.5 is C, ≥ −1.5 is D, otherwise F.",
    example: "One standard deviation above the mean is a B on this band.",
    fields: [num("z", "z-score", 1, "", -4, 4, 0.1)],
    solve(i) {
      const z = n(i, "z");
      const letter = z >= 1.5 ? "A" : z >= 0.5 ? "B" : z >= -0.5 ? "C" : z >= -1.5 ? "D" : "F";
      return [{ label: "Letter on this band", value: letter }];
    },
  },
  {
    slug: "molarity",
    title: "Molarity",
    subject: "Science",
    category: "productivity",
    summary: "Moles of solute dissolved in litres of solution.",
    formula: "Molarity = moles / litres.",
    example: "0.5 mol in 2 L is 0.25 mol/L.",
    fields: [num("moles", "Moles of solute", 0.5, "mol", 0), num("litres", "Litres of solution", 2, "L", 0.0001)],
    solve: (i) => [numResult("Molarity", n(i, "moles") / n(i, "litres"), 3, " mol/L")],
  },
  {
    slug: "molality",
    title: "Molality",
    subject: "Science",
    category: "productivity",
    summary: "Moles of solute per kilogram of solvent. The mass is the solvent, not the solution.",
    formula: "Molality = moles / kilograms of solvent.",
    example: "0.2 mol in 0.5 kg of water is 0.4 mol/kg.",
    fields: [num("moles", "Moles of solute", 0.2, "mol", 0), num("kg", "Solvent mass", 0.5, "kg", 0.0001)],
    solve: (i) => [numResult("Molality", n(i, "moles") / n(i, "kg"), 3, " mol/kg")],
  },
  {
    slug: "dilution",
    title: "Dilution",
    subject: "Science",
    category: "productivity",
    summary: "The volume of concentrated stock you pipette when you know both concentrations and the volume you want to make.",
    formula: "C1 V1 = C2 V2, so V1 = C2 V2 / C1.",
    example: "To make 250 mL of 0.2 M from 1 M stock, pipette 50 mL of stock.",
    fields: [num("c1", "Stock concentration", 1, "M", 0.0001), num("c2", "Target concentration", 0.2, "M", 0), num("v2", "Target volume", 250, "mL", 0)],
    solve: (i) => [numResult("Stock to pipette", (n(i, "c2") * n(i, "v2")) / n(i, "c1"), 2, " mL")],
  },
  {
    slug: "moles-from-grams",
    title: "Moles from Grams",
    subject: "Science",
    category: "productivity",
    summary: "Converts a mass to moles using the molar mass from the periodic table or your data booklet.",
    formula: "Moles = grams / molar mass.",
    example: "18 g of water, molar mass 18 g/mol, is 1 mol.",
    fields: [num("grams", "Mass", 18, "g", 0), num("mm", "Molar mass", 18, "g/mol", 0.0001)],
    solve: (i) => [numResult("Moles", n(i, "grams") / n(i, "mm"), 4, " mol")],
  },
  {
    slug: "ideal-gas",
    title: "Ideal Gas Pressure",
    subject: "Science",
    category: "productivity",
    summary: "Pressure from the ideal gas law. R is 0.0821 L·atm / (mol·K). Temperature must be in kelvin.",
    formula: "P = n R T / V.",
    example: "1 mol at 300 K in 24.6 L is about 1 atm.",
    fields: [num("moles", "Moles", 1, "mol", 0), num("temp", "Temperature", 300, "K", 1), num("vol", "Volume", 24.6, "L", 0.0001)],
    solve: (i) => [numResult("Pressure", (n(i, "moles") * 0.082057 * n(i, "temp")) / n(i, "vol"), 3, " atm")],
  },
  {
    slug: "density-mass-volume",
    title: "Density, Mass, or Volume",
    subject: "Science",
    category: "productivity",
    summary: "Fills in the missing one of density, mass, and volume. Leave the unknown as 0.",
    formula: "Density = mass / volume.",
    example: "Mass 20 g and volume 8 mL gives density 2.5 g/mL.",
    fields: [num("d", "Density (0 if unknown)", 0, "g/mL", 0), num("m", "Mass (0 if unknown)", 20, "g", 0), num("v", "Volume (0 if unknown)", 8, "mL", 0)],
    solve(i) {
      const d = n(i, "d");
      const m = n(i, "m");
      const v = n(i, "v");
      if (!d && m && v) return [numResult("Density", m / v, 3, " g/mL")];
      if (!m && d && v) return [numResult("Mass", d * v, 3, " g")];
      if (!v && d && m) return [numResult("Volume", m / d, 3, " mL")];
      return [{ label: "Result", value: "Leave exactly one field at 0" }];
    },
  },
  {
    slug: "specific-heat",
    title: "Heat and Specific Heat",
    subject: "Science",
    category: "productivity",
    summary: "Heat needed to change the temperature of a mass. Specific heat of water is about 4.184 J/g·°C.",
    formula: "q = m c ΔT.",
    example: "100 g of water by 10 °C needs about 4184 J.",
    fields: [num("m", "Mass", 100, "g", 0), num("c", "Specific heat", 4.184, "J/g°C", 0), num("dt", "Temperature change", 10, "°C")],
    solve: (i) => [numResult("Heat", n(i, "m") * n(i, "c") * n(i, "dt"), 1, " J")],
  },
  {
    slug: "ohms-law",
    title: "Ohm's Law",
    subject: "Science",
    category: "productivity",
    summary: "Finds the missing voltage, current, or resistance. Leave the unknown as 0.",
    formula: "V = I R.",
    example: "2 A through 5 Ω is 10 V.",
    fields: [num("v", "Voltage (0 if unknown)", 0, "V", 0), num("i", "Current (0 if unknown)", 2, "A", 0), num("r", "Resistance (0 if unknown)", 5, "Ω", 0)],
    solve(i) {
      const v = n(i, "v"), current = n(i, "i"), r = n(i, "r");
      if (!v && current && r) return [numResult("Voltage", current * r, 3, " V")];
      if (!current && v && r) return [numResult("Current", v / r, 3, " A")];
      if (!r && v && current) return [numResult("Resistance", v / current, 3, " Ω")];
      return [{ label: "Result", value: "Leave exactly one field at 0" }];
    },
  },
  {
    slug: "electrical-power",
    title: "Electrical Power",
    subject: "Science",
    category: "productivity",
    summary: "Power from voltage and current, and the energy if that power runs for the hours you type.",
    formula: "P = V I. Energy in kWh = P × hours / 1000 when P is in watts.",
    example: "230 V at 2 A is 460 W. For 3 hours that is 1.38 kWh.",
    fields: [num("v", "Voltage", 230, "V", 0), num("i", "Current", 2, "A", 0), num("hours", "Hours running", 3, "h", 0)],
    solve(i) {
      const watts = n(i, "v") * n(i, "i");
      return [numResult("Power", watts, 1, " W"), numResult("Energy", (watts * n(i, "hours")) / 1000, 3, " kWh")];
    },
  },
  {
    slug: "kinetic-energy",
    title: "Kinetic Energy",
    subject: "Science",
    category: "productivity",
    summary: "Energy of a mass moving at a speed. Mass in kilograms, speed in metres per second, energy in joules.",
    formula: "KE = ½ m v².",
    example: "2 kg at 3 m/s has 9 J.",
    fields: [num("m", "Mass", 2, "kg", 0), num("v", "Speed", 3, "m/s", 0)],
    solve: (i) => [numResult("Kinetic energy", 0.5 * n(i, "m") * n(i, "v") ** 2, 2, " J")],
  },
  {
    slug: "potential-energy",
    title: "Gravitational Potential Energy",
    subject: "Science",
    category: "productivity",
    summary: "Energy of a mass lifted through a height near Earth's surface. g is 9.8 unless you change it.",
    formula: "PE = m g h.",
    example: "1 kg lifted 2 m is 19.6 J.",
    fields: [num("m", "Mass", 1, "kg", 0), num("h", "Height", 2, "m", 0), num("g", "g", 9.8, "m/s²", 0)],
    solve: (i) => [numResult("Potential energy", n(i, "m") * n(i, "g") * n(i, "h"), 2, " J")],
  },
  {
    slug: "speed-acceleration",
    title: "Speed and Acceleration",
    subject: "Science",
    category: "productivity",
    summary: "Average speed from distance and time, and acceleration from a change in speed over that time.",
    formula: "Speed = distance / time. Acceleration = (final speed − start speed) / time.",
    example: "100 m in 20 s is 5 m/s. From rest, the acceleration is 0.25 m/s².",
    fields: [num("distance", "Distance", 100, "m", 0), num("time", "Time", 20, "s", 0.0001), num("u", "Start speed", 0, "m/s", 0), num("v", "Final speed", 5, "m/s", 0)],
    solve: (i) => [numResult("Average speed", n(i, "distance") / n(i, "time"), 3, " m/s"), numResult("Acceleration", (n(i, "v") - n(i, "u")) / n(i, "time"), 3, " m/s²")],
  },
  {
    slug: "wavelength-frequency",
    title: "Wavelength and Frequency",
    subject: "Science",
    category: "productivity",
    summary: "The missing one of wave speed, frequency, and wavelength. Leave the unknown as 0. Speed of light is 3×10^8 m/s if you are doing light.",
    formula: "v = f λ.",
    example: "Frequency 2 Hz and wavelength 3 m means the wave speed is 6 m/s.",
    fields: [num("v", "Speed (0 if unknown)", 0, "m/s", 0), num("f", "Frequency (0 if unknown)", 2, "Hz", 0), num("l", "Wavelength (0 if unknown)", 3, "m", 0)],
    solve(i) {
      const v = n(i, "v"), f = n(i, "f"), l = n(i, "l");
      if (!v && f && l) return [numResult("Speed", f * l, 3, " m/s")];
      if (!f && v && l) return [numResult("Frequency", v / l, 3, " Hz")];
      if (!l && v && f) return [numResult("Wavelength", v / f, 4, " m")];
      return [{ label: "Result", value: "Leave exactly one field at 0" }];
    },
  },
  {
    slug: "ph-from-hydrogen",
    title: "pH from Hydrogen Ion Concentration",
    subject: "Science",
    category: "productivity",
    summary: "pH from [H+] in mol/L, and a plain label for acid, neutral, or alkali using 7 as neutral at 25 °C.",
    formula: "pH = −log10([H+]).",
    example: "[H+] of 0.001 is pH 3.",
    fields: [num("h", "[H+]", 0.001, "mol/L", 1e-14, 10, 0.000001)],
    solve(i) {
      const ph = -Math.log10(n(i, "h"));
      const label = ph < 6.5 ? "Acidic on this scale" : ph > 7.5 ? "Alkaline on this scale" : "Near neutral";
      return [numResult("pH", ph, 2), { label: "Reading", value: label }];
    },
  },
  {
    slug: "half-life",
    title: "Half-Life Remaining",
    subject: "Science",
    category: "productivity",
    summary: "How much of a sample is left after a number of half-lives, and the time that many half-lives take.",
    formula: "Remaining = start × (1/2)^n. Time = n × half-life.",
    example: "80 g after 3 half-lives of 2 hours is 10 g, at 6 hours.",
    fields: [num("start", "Starting amount", 80, "g", 0), num("n", "Half-lives passed", 3, "", 0, 40, 1), num("t", "Length of one half-life", 2, "h", 0)],
    solve: (i) => [numResult("Amount left", n(i, "start") * 0.5 ** n(i, "n"), 3, " g"), numResult("Time passed", n(i, "n") * n(i, "t"), 2, " h")],
  },
  {
    slug: "boyles-law",
    title: "Boyle's Law",
    subject: "Science",
    category: "productivity",
    summary: "New volume when pressure changes and temperature stays the same.",
    formula: "P1 V1 = P2 V2, so V2 = P1 V1 / P2.",
    example: "2 L at 1 atm, compressed to 2 atm, becomes 1 L.",
    fields: [num("p1", "First pressure", 1, "atm", 0.0001), num("v1", "First volume", 2, "L", 0), num("p2", "Second pressure", 2, "atm", 0.0001)],
    solve: (i) => [numResult("New volume", (n(i, "p1") * n(i, "v1")) / n(i, "p2"), 3, " L")],
  },
  {
    slug: "charles-law",
    title: "Charles's Law",
    subject: "Science",
    category: "productivity",
    summary: "New volume when temperature changes and pressure stays the same. Temperatures are in kelvin.",
    formula: "V1 / T1 = V2 / T2, so V2 = V1 × T2 / T1.",
    example: "2 L at 300 K, warmed to 330 K, becomes 2.2 L.",
    fields: [num("v1", "First volume", 2, "L", 0), num("t1", "First temperature", 300, "K", 1), num("t2", "Second temperature", 330, "K", 1)],
    solve: (i) => [numResult("New volume", (n(i, "v1") * n(i, "t2")) / n(i, "t1"), 3, " L")],
  },
  {
    slug: "percent-yield",
    title: "Percent Yield",
    subject: "Science",
    category: "productivity",
    summary: "What you actually collected, as a percentage of what the balanced equation said you should collect.",
    formula: "Percent yield = actual / theoretical × 100.",
    example: "8.4 g collected against 10 g theoretical is 84%.",
    fields: [num("actual", "Actual yield", 8.4, "g", 0), num("theo", "Theoretical yield", 10, "g", 0.0001)],
    solve: (i) => [numResult("Percent yield", (n(i, "actual") / n(i, "theo")) * 100, 1, "%")],
  },
  {
    slug: "empirical-formula-ratio",
    title: "Empirical Formula Ratio",
    subject: "Science",
    category: "productivity",
    summary: "Simplest whole-number ratio of two elements from their mole counts. Divide both by the smaller count, then round to the nearest whole number.",
    formula: "Ratio = moles A : moles B, each divided by the smaller one.",
    example: "0.2 mol C and 0.4 mol H is 1:2.",
    fields: [num("a", "Moles of element A", 0.2, "mol", 0), num("b", "Moles of element B", 0.4, "mol", 0)],
    solve(i) {
      const a = n(i, "a");
      const b = n(i, "b");
      const small = Math.min(a, b);
      return [{ label: "Whole-number ratio A:B", value: `${fmt(Math.round(a / small), 0)} : ${fmt(Math.round(b / small), 0)}` }];
    },
  },
  {
    slug: "resistors-series-parallel",
    title: "Resistors in Series and Parallel",
    subject: "Science",
    category: "productivity",
    summary: "Equivalent resistance of two resistors both ways: one path (series) and two paths (parallel).",
    formula: "Series = R1 + R2. Parallel = 1 / (1/R1 + 1/R2).",
    example: "4 Ω and 6 Ω. Series is 10 Ω. Parallel is 2.4 Ω.",
    fields: [num("r1", "First resistor", 4, "Ω", 0.0001), num("r2", "Second resistor", 6, "Ω", 0.0001)],
    solve: (i) => [
      numResult("Series", n(i, "r1") + n(i, "r2"), 3, " Ω"),
      numResult("Parallel", 1 / (1 / n(i, "r1") + 1 / n(i, "r2")), 3, " Ω"),
    ],
  },
  {
    slug: "projectile-motion",
    title: "Projectile Range",
    subject: "Science",
    category: "productivity",
    summary: "Horizontal range on level ground, ignoring air resistance. The angle is in degrees.",
    formula: "Range = v² sin(2θ) / g.",
    example: "20 m/s at 45° and g = 9.8 gives about 40.8 m.",
    fields: [num("v", "Launch speed", 20, "m/s", 0), num("deg", "Angle", 45, "°", 0, 90, 1), num("g", "g", 9.8, "m/s²", 0.1)],
    solve: (i) => [numResult("Range", (n(i, "v") ** 2 * Math.sin((2 * n(i, "deg") * Math.PI) / 180)) / n(i, "g"), 2, " m")],
  },
  {
    slug: "free-fall",
    title: "Free Fall",
    subject: "Science",
    category: "productivity",
    summary: "Time to fall a height from rest, and the speed at the bottom. Air resistance is ignored.",
    formula: "Time = √(2h/g). Speed = √(2 g h).",
    example: "A drop of 20 m at g = 9.8 takes about 2.02 s and arrives at about 19.8 m/s.",
    fields: [num("h", "Height", 20, "m", 0), num("g", "g", 9.8, "m/s²", 0.1)],
    solve: (i) => [numResult("Time", Math.sqrt((2 * n(i, "h")) / n(i, "g")), 2, " s"), numResult("Speed", Math.sqrt(2 * n(i, "g") * n(i, "h")), 2, " m/s")],
  },
  {
    slug: "hookes-law",
    title: "Hooke's Law",
    subject: "Science",
    category: "productivity",
    summary: "Force a spring exerts when it is stretched, or the stretch if you know the force. Leave the unknown as 0.",
    formula: "F = k x.",
    example: "A 200 N/m spring stretched 0.05 m pulls with 10 N.",
    fields: [num("f", "Force (0 if unknown)", 0, "N", 0), num("k", "Spring constant", 200, "N/m", 0), num("x", "Stretch (0 if unknown)", 0.05, "m", 0)],
    solve(i) {
      const f = n(i, "f"), k = n(i, "k"), x = n(i, "x");
      if (!f) return [numResult("Force", k * x, 3, " N")];
      if (!x) return [numResult("Stretch", f / k, 4, " m")];
      return [numResult("Spring constant", f / x, 2, " N/m")];
    },
  },
  {
    slug: "buoyancy",
    title: "Buoyant Force",
    subject: "Science",
    category: "productivity",
    summary: "Upward force on an object from the fluid it displaces. Density of water is 1000 kg/m³ if you have not been told otherwise.",
    formula: "Fb = fluid density × displaced volume × g.",
    example: "0.002 m³ of water at g = 9.8 gives 19.6 N.",
    fields: [num("density", "Fluid density", 1000, "kg/m³", 0), num("volume", "Displaced volume", 0.002, "m³", 0), num("g", "g", 9.8, "m/s²", 0)],
    solve: (i) => [numResult("Buoyant force", n(i, "density") * n(i, "volume") * n(i, "g"), 2, " N")],
  },
  {
    slug: "speed-distance-time",
    title: "Speed, Distance, Time",
    subject: "Science",
    category: "productivity",
    summary: "The missing one of speed, distance, and time. Leave the unknown as 0. Units stay as you typed them.",
    formula: "Speed = distance / time.",
    example: "150 km in 3 hours is 50 km/h.",
    fields: [num("s", "Speed (0 if unknown)", 0, "", 0), num("d", "Distance (0 if unknown)", 150, "", 0), num("t", "Time (0 if unknown)", 3, "", 0)],
    solve(i) {
      const s = n(i, "s"), d = n(i, "d"), t = n(i, "t");
      if (!s && d && t) return [numResult("Speed", d / t, 3)];
      if (!d && s && t) return [numResult("Distance", s * t, 3)];
      if (!t && s && d) return [numResult("Time", d / s, 3)];
      return [{ label: "Result", value: "Leave exactly one field at 0" }];
    },
  },
];
