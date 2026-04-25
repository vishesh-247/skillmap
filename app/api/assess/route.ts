import { NextRequest, NextResponse } from "next/server";
import { getNextAssessorMessage } from "@/lib/agents/assessor";
import type { AssessmentState } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const state: AssessmentState = await req.json();
    const result = await getNextAssessorMessage(state);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Assess error:", err);
    return NextResponse.json({ error: "Assessment step failed" }, { status: 500 });
  }
}
