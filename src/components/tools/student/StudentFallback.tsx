"use client";

import { notFound } from "next/navigation";
import { getStudentTool } from "@/lib/studentTools";
import StudentToolView from "./StudentToolView";

export default function StudentFallback({ slug }: { slug: string }) {
  const tool = getStudentTool(slug);
  if (!tool) {
    notFound();
  }
  return <StudentToolView tool={tool} />;
}
