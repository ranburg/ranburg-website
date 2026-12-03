import { setRequestLocale } from "next-intl/server";
import { isAppLocale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import EmailLink from "@/components/contact/EmailLink";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isAppLocale(raw) ? raw : "en";
  return buildMetadata({
    title: "Disclaimer | Ranburg LLP",
    description:
      "Disclaimer for Ranburg.com free online tools, calculators, and utilities. Results are estimates only — not professional advice.",
    path: "/disclaimer",
    locale,
  });
}

export default async function DisclaimerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  setRequestLocale(isAppLocale(raw) ? raw : "en");
  return (
    <div className="pb-24">
      <PageHero narrow eyebrow="Legal" title="Disclaimer" lede="Last updated: June 2025" />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="card rise-soft space-y-5 p-6 text-base leading-[1.8] text-theme-muted sm:p-10">
          <p>
            Ranburg.com provides free online tools, calculators, formatters, and utilities for general informational and productivity purposes. By using this website, you agree to the terms below.
          </p>
          <h2 className="pt-4 text-2xl font-medium tracking-tight text-theme-heading">No Professional Advice</h2>
          <p>
            Financial calculators, tax tools (including GST), currency converters, and business metric utilities produce indicative estimates only. They do not constitute financial, tax, legal, or investment advice. Consult qualified professionals before making financial or tax decisions.
          </p>
          <h2 className="pt-4 text-2xl font-medium tracking-tight text-theme-heading">Tool Accuracy</h2>
          <p>
            While we strive for accuracy, Ranburg LLP makes no warranties about completeness, reliability, or suitability of tool outputs. Salesforce developer generators produce starting templates that must be reviewed in a sandbox before production deployment.
          </p>
          <h2 className="pt-4 text-2xl font-medium tracking-tight text-theme-heading">Privacy & Data</h2>
          <p>
            Most tools process data locally in your browser. See our{" "}
            <Link href="/privacy" className="text-accent hover:underline">Privacy Policy</Link> for details on analytics and contact form data.
          </p>
          <h2 className="pt-4 text-2xl font-medium tracking-tight text-theme-heading">External Links & APIs</h2>
          <p>
            Some tools fetch third-party data (e.g., live exchange rates). Ranburg is not responsible for third-party service availability or accuracy.
          </p>
          <h2 className="pt-4 text-2xl font-medium tracking-tight text-theme-heading">Limitation of Liability</h2>
          <p>
            Ranburg LLP is not liable for damages arising from use of free tools or website content. Maximum liability for paid consulting services is governed by separate agreements.
          </p>
          <p>
            Questions: <EmailLink className="text-accent hover:underline" />
          </p>
        </div>
      </div>
    </div>
  );
}
