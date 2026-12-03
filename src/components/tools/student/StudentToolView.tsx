"use client";

import { useMemo, useState } from "react";
import type { InputMap, StudentTool } from "@/lib/studentTools/types";
import { FieldLabel, Panel, ToolNote, ToolStack } from "../kit";

function initialInput(tool: StudentTool): InputMap {
  const input: InputMap = {};
  for (const field of tool.fields) input[field.key] = field.value;
  return input;
}

export default function StudentToolView({ tool }: { tool: StudentTool }) {
  const [input, setInput] = useState<InputMap>(() => initialInput(tool));
  const results = useMemo(() => tool.solve(input), [tool, input]);

  return (
    <ToolStack>
      <p className="text-sm leading-relaxed text-theme-muted">{tool.summary}</p>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Panel title="Your numbers">
          <div className="grid gap-4 sm:grid-cols-2">
            {tool.fields.map((field) => (
              <div key={field.key} className={field.kind === "text" ? "sm:col-span-2" : undefined}>
              <FieldLabel label={field.label} hint={field.kind === "number" ? field.unit : undefined}>
                {field.kind === "number" ? (
                  <input
                    className="input-field"
                    type="number"
                    inputMode="decimal"
                    value={String(input[field.key] ?? "")}
                    min={field.min}
                    max={field.max}
                    step={field.step ?? "any"}
                    onChange={(event) => {
                      const next = event.target.value === "" ? "" : Number(event.target.value);
                      setInput((prev) => ({ ...prev, [field.key]: next }));
                    }}
                  />
                ) : (
                  <textarea
                    className="input-field sm:col-span-2"
                    rows={field.rows ?? 5}
                    placeholder={field.placeholder}
                    value={String(input[field.key] ?? "")}
                    onChange={(event) => setInput((prev) => ({ ...prev, [field.key]: event.target.value }))}
                  />
                )}
              </FieldLabel>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Result">
          <dl className="space-y-4">
            {results.map((row) => (
              <div key={row.label}>
                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-theme-subtle">{row.label}</dt>
                <dd className="mt-1 text-2xl font-medium tracking-tight text-theme-heading">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
      <Panel title="Worked example">
        <p className="text-sm leading-relaxed text-theme-body">{tool.example}</p>
        <p className="mt-3 text-sm leading-relaxed text-theme-muted">{tool.formula}</p>
        <ToolNote>Your school or college rule wins if it uses a different scale, grace policy, or rounding.</ToolNote>
      </Panel>
    </ToolStack>
  );
}
