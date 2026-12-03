import { fmt, n, type InputMap, type ResultRow } from "./types";

export { fmt };

export function creditAverage(input: InputMap, count: number): { average: number; credits: number; points: number } {
  let points = 0;
  let credits = 0;
  for (let i = 1; i <= count; i += 1) {
    const credit = n(input, `c${i}`);
    const grade = n(input, `g${i}`);
    if (credit > 0 && Number.isFinite(grade)) {
      points += grade * credit;
      credits += credit;
    }
  }
  return { average: credits > 0 ? points / credits : NaN, credits, points };
}

export function linesOf(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function numbersIn(raw: string): number[] {
  return linesOf(raw)
    .flatMap((line) => line.split(/[, ]+/))
    .map((part) => Number(part))
    .filter((value) => Number.isFinite(value));
}

export function fact(nValue: number): number {
  if (!Number.isInteger(nValue) || nValue < 0 || nValue > 170) return NaN;
  let out = 1;
  for (let i = 2; i <= nValue; i += 1) out *= i;
  return out;
}

export function nCr(nValue: number, rValue: number): number {
  if (!Number.isInteger(nValue) || !Number.isInteger(rValue) || nValue < 0 || rValue < 0 || rValue > nValue) return NaN;
  const r = Math.min(rValue, nValue - rValue);
  let out = 1;
  for (let i = 1; i <= r; i += 1) out = (out * (nValue - r + i)) / i;
  return out;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x;
}

export function letterFromPercent(percent: number): string {
  if (!Number.isFinite(percent)) return "—";
  if (percent >= 90) return "A+";
  if (percent >= 80) return "A";
  if (percent >= 70) return "B";
  if (percent >= 60) return "C";
  if (percent >= 50) return "D";
  if (percent >= 40) return "E";
  return "F";
}

export function tenPointFromPercent(percent: number): number {
  if (percent >= 90) return 10;
  if (percent >= 80) return 9;
  if (percent >= 70) return 8;
  if (percent >= 60) return 7;
  if (percent >= 50) return 6;
  if (percent >= 40) return 5;
  if (percent >= 33) return 4;
  return 0;
}

export function fourPointFromPercent(percent: number): number {
  if (percent >= 90) return 4;
  if (percent >= 80) return 3;
  if (percent >= 70) return 2;
  if (percent >= 60) return 1;
  return 0;
}

export function show(rows: Array<[string, string]>): ResultRow[] {
  return rows.map(([label, value]) => ({ label, value }));
}

export function numResult(label: string, value: number, digits = 2, suffix = ""): ResultRow {
  return { label, value: Number.isFinite(value) ? `${fmt(value, digits)}${suffix}` : "—" };
}
