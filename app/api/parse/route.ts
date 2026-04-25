import { NextRequest, NextResponse } from "next/server";
import { parseBoth } from "@/lib/agents/parser";
import { buildSkillsToAssess, getOpeningMessage } from "@/lib/agents/assessor";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const jdText = formData.get("jd_text") as string;
    const resumeText = formData.get("resume_text") as string;

    if (!jdText || !resumeText) {
      return NextResponse.json({ error: "Both JD and resume text required" }, { status: 400 });
    }

    const parsed = await parseBoth(jdText, resumeText);
    const skillsToAssess = buildSkillsToAssess(parsed);
    const openingMessage = getOpeningMessage(parsed, skillsToAssess);

    return NextResponse.json({ parsed, skillsToAssess, openingMessage });
  } catch (err) {
    console.error("Parse error:", err);
    return NextResponse.json({ error: "Failed to parse documents" }, { status: 500 });
  }
}
