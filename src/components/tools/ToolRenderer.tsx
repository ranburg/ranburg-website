"use client";

import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import { BASE_TOOL_COMPONENTS } from "./registry";
import { EXTENDED_TOOL_COMPONENTS } from "./extendedRegistry";

const ALL_TOOLS = { ...BASE_TOOL_COMPONENTS, ...EXTENDED_TOOL_COMPONENTS };
const StudentFallback = dynamic(() => import("./student/StudentFallback"));

export default function ToolRenderer({ slug }: { slug: string }) {
  const Tool = ALL_TOOLS[slug];
  if (Tool) return <Tool />;
  return <StudentFallback slug={slug} />;
}
