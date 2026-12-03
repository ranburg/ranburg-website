import type { ToolCategoryId } from "../toolsConfig";

export type NumField = {
  kind: "number";
  key: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
};

export type TextField = {
  kind: "text";
  key: string;
  label: string;
  value: string;
  placeholder?: string;
  rows?: number;
};

export type Field = NumField | TextField;

export type ResultRow = { label: string; value: string };

export type InputMap = Record<string, number | string>;

export type StudentTool = {
  slug: string;
  title: string;
  subject: string;
  category: ToolCategoryId;
  summary: string;
  formula: string;
  example: string;
  fields: Field[];
  solve: (input: InputMap) => ResultRow[];
};

export function num(
  key: string,
  label: string,
  value: number,
  unit?: string,
  min?: number,
  max?: number,
  step?: number,
): NumField {
  return { kind: "number", key, label, value, unit, min, max, step };
}

export function text(key: string, label: string, value: string, placeholder?: string, rows = 5): TextField {
  return { kind: "text", key, label, value, placeholder, rows };
}

export function n(input: InputMap, key: string): number {
  const value = Number(input[key]);
  return Number.isFinite(value) ? value : NaN;
}

export function s(input: InputMap, key: string): string {
  return String(input[key] ?? "");
}

export function fmt(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "—";
  return value.toLocaleString("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}

export function pair(label: string, value: string): ResultRow[] {
  return [{ label, value }];
}
