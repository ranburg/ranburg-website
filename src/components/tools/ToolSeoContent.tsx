import type { ToolConfig } from "@/lib/toolsConfig";
import { editorialToolFaqs, toolWorkedExample } from "@/lib/toolSeoGenerator";
import { TOOL_WORKED_EXAMPLES } from "@/lib/seoGrowthConfig";
import { PRIORITY_TOOL_GUIDES } from "@/lib/priorityToolGuides";
import { getStudentTool } from "@/lib/studentTools";

/**
 * Only this tool's formula, example, and its own questions.
 * Shared essays ("who it is for", benefits lists, comparison tables) are not rendered.
 * Student calculators already show their formula and example next to the inputs.
 */
export default function ToolSeoContent({ tool }: { tool: ToolConfig }) {
  if (getStudentTool(tool.slug)) return null;
  const formula = tool.formula?.trim() ?? "";
  const bannerExample = TOOL_WORKED_EXAMPLES[tool.slug]?.[0]?.trim();
  const example = toolWorkedExample(tool);
  const showExample = Boolean(example) && example !== bannerExample && example !== formula;
  const faqs = editorialToolFaqs(tool);
  const guide = PRIORITY_TOOL_GUIDES[tool.slug];
  if (!formula && !showExample && faqs.length === 0 && !guide?.length) return null;

  return (
    <article className="mt-16 space-y-10 border-t border-theme-subtle pt-12">
      {guide && guide.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-medium tracking-tight text-theme-heading">What this page does</h2>
          {guide.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="text-sm leading-relaxed text-theme-muted sm:text-base">
              {paragraph}
            </p>
          ))}
        </section>
      )}
      {formula && (
        <section>
          <h2 className="text-xl font-medium tracking-tight text-theme-heading">How this result is calculated</h2>
          <p className="mt-3 text-sm leading-relaxed text-theme-muted sm:text-base">{formula}</p>
        </section>
      )}
      {showExample && (
        <section>
          <h2 className="text-xl font-medium tracking-tight text-theme-heading">A worked example</h2>
          <p className="mt-3 text-sm leading-relaxed text-theme-muted sm:text-base">{example}</p>
        </section>
      )}
      {faqs.length > 0 && (
        <section>
          <h2 className="text-xl font-medium tracking-tight text-theme-heading">Questions about {tool.title}</h2>
          <dl className="mt-4 space-y-6">
            {faqs.map((item) => (
              <div key={item.question}>
                <dt className="font-medium text-theme-heading">{item.question}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-theme-muted sm:text-base">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </article>
  );
}
