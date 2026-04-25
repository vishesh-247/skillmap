import { NextRequest, NextResponse } from "next/server";
import { generateLearningPlan } from "@/lib/agents/planner";
import type { ParsedData, SkillScore } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: NextRequest) {
  try {
    const { parsed, scores }: { parsed: ParsedData; scores: SkillScore[] } = await req.json();
    const plan = await generateLearningPlan(parsed, scores);
    return NextResponse.json({ plan });
  } catch (err) {
    console.error("Plan error:", err);
    return NextResponse.json({ error: "Failed to generate learning plan" }, { status: 500 });
  }
}
