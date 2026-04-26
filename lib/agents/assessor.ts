import { chat, MAIN_MODEL, FAST_MODEL } from "@/lib/groq";
import type { ParsedData, Message, SkillScore, AssessmentState } from "@/lib/types";

const ASSESSOR_SYSTEM = `You are a senior technical interviewer conducting a skill proficiency assessment.
Your job is to determine a candidate's REAL proficiency in specific skills through conversation.

Rules:
- Ask ONE focused question at a time
- Adapt difficulty based on their answers: if they answer well → go deeper; if they struggle → stay accessible
- Ask about concrete experience, not just theory
- Probe for understanding of tradeoffs, edge cases, and real-world application
- Do NOT reveal the scoring rubric
- Be professional and encouraging, not harsh
- Never ask multiple questions in one message

Question types to use:
1. OPEN: "Tell me about how you've used X in a real project"
2. DEPTH: "Can you explain how X works internally / under the hood?"
3. SCENARIO: "How would you approach [specific realistic problem] using X?"
4. TRADEOFF: "When would you NOT use X? What are its limitations?"

Scoring rubric (internal, do not reveal):
1-3: Awareness only — knows the name, vague description, no real usage
4-5: Basic usage — can use it with documentation, understands fundamentals
6-7: Working proficiency — uses it regularly, understands most concepts, knows common patterns
8-9: Strong proficiency — deep understanding, knows internals, can explain tradeoffs confidently
10: Expert — could teach it, knows edge cases, has strong informed opinions, has used it at scale`;

export function buildSkillsToAssess(parsed: ParsedData): string[] {
  // Prioritize: critical first, then important, limit to 6 skills max for UX
  const critical = parsed.jd.required_skills
    .filter((s) => s.importance === "critical")
    .map((s) => s.name);
  const important = parsed.jd.required_skills
    .filter((s) => s.importance === "important")
    .map((s) => s.name);
  return [...critical, ...important].slice(0, 6);
}

export async function getNextAssessorMessage(state: AssessmentState): Promise<{
  message: string;
  completed_skill_score?: SkillScore;
  is_assessment_complete: boolean;
}> {
  const { parsed, conversation, current_skill_index, skills_to_assess, scores, questions_asked_for_current_skill } = state;

  // All skills assessed
  if (current_skill_index >= skills_to_assess.length) {
    return {
      message: generateClosingMessage(parsed.resume.name, scores),
      is_assessment_complete: true,
    };
  }

  const currentSkill = skills_to_assess[current_skill_index];
  const candidateSkillInfo = parsed.resume.candidate_skills.find(
    (s) => s.name.toLowerCase() === currentSkill.toLowerCase()
  );
  const requiredSkillInfo = parsed.jd.required_skills.find(
    (s) => s.name.toLowerCase() === currentSkill.toLowerCase()
  );

  // Adaptive scoring: score early if answers are clearly weak, go up to 3 questions if strong
  const lastUserMsg = [...conversation].reverse().find((m) => m.role === "user")?.content ?? "";
  const isWeakAnswer =
    lastUserMsg.length < 25 ||
    /\b(idk|i don't know|don't know|i do not know|can't|cannot|i can't|i cannot|not sure|unsure|never used|never heard|no idea|i have no|no experience|haven't used|have not used)\b/i.test(lastUserMsg) ||
    /^(no|nope|nothing|none|idk|skip|na|n\/a)\.?$/i.test(lastUserMsg.trim());
  const shouldScore =
    questions_asked_for_current_skill >= 3 ||
    (questions_asked_for_current_skill >= 1 && isWeakAnswer);

  if (shouldScore) {
    const score = await scoreSkill(currentSkill, requiredSkillInfo?.importance ?? "important", candidateSkillInfo?.claimed_level ?? "intermediate", conversation, parsed);
    const nextSkillIndex = current_skill_index + 1;
    const isLast = nextSkillIndex >= skills_to_assess.length;

    if (isLast) {
      return {
        message: generateClosingMessage(parsed.resume.name, [...scores, score]),
        completed_skill_score: score,
        is_assessment_complete: true,
      };
    }

    const nextSkill = skills_to_assess[nextSkillIndex];
    const transitionMsg = await generateTransitionQuestion(nextSkill, parsed, conversation);
    return {
      message: transitionMsg,
      completed_skill_score: score,
      is_assessment_complete: false,
    };
  }

  // Generate next question for current skill
  const context = buildSkillContext(currentSkill, candidateSkillInfo, parsed, conversation, questions_asked_for_current_skill);
  const question = await generateQuestion(context);
  return { message: question, is_assessment_complete: false };
}

function buildSkillContext(
  skill: string,
  candidateInfo: ParsedData["resume"]["candidate_skills"][0] | undefined,
  parsed: ParsedData,
  conversation: Message[],
  questionsAsked: number
) {
  const recentConversation = conversation.slice(-6).map((m) => `${m.role === "assistant" ? "Interviewer" : "Candidate"}: ${m.content}`).join("\n");

  return `You are assessing: "${skill}"
Target role: ${parsed.jd.role}${parsed.jd.company ? ` at ${parsed.jd.company}` : ""}
Candidate: ${parsed.resume.name}${parsed.resume.current_role ? `, currently ${parsed.resume.current_role}` : ""}
Candidate's claimed proficiency in ${skill}: ${candidateInfo?.claimed_level ?? "not mentioned in resume"}
Candidate's evidence from resume: ${candidateInfo?.evidence ?? "no direct mention"}
Questions asked so far for this skill: ${questionsAsked}

Recent conversation:
${recentConversation || "This is the first question for this skill."}

${questionsAsked === 0
  ? `Ask an opening question about ${skill}. Start with an experience-based question (OPEN type). Keep it conversational.`
  : questionsAsked === 1
  ? `Based on their previous answer, ask a follow-up that tests DEEPER understanding of ${skill}. If they answered well, go harder (DEPTH or TRADEOFF). If they struggled, try a practical SCENARIO.`
  : `Ask a final question about ${skill} — focus on a real-world scenario or tradeoff that reveals their true level.`
}

Write ONLY the question, nothing else. No preamble. No "As your interviewer..." Just the question.`;
}

async function generateQuestion(context: string): Promise<string> {
  return chat(
    [
      { role: "system", content: ASSESSOR_SYSTEM },
      { role: "user", content: context },
    ],
    { model: MAIN_MODEL, temperature: 0.6, max_tokens: 200 }
  );
}

async function generateTransitionQuestion(nextSkill: string, parsed: ParsedData, conversation: Message[]): Promise<string> {
  const candidateInfo = parsed.resume.candidate_skills.find(
    (s) => s.name.toLowerCase() === nextSkill.toLowerCase()
  );

  const prompt = `You've finished assessing the previous skill. Now smoothly transition to assessing "${nextSkill}".
Candidate: ${parsed.resume.name}
Their background with ${nextSkill}: ${candidateInfo?.claimed_level ?? "not mentioned"} — ${candidateInfo?.evidence ?? "not in resume"}

Write a brief transition sentence + first question about ${nextSkill}. Keep it natural and conversational.
Example: "Great, let's move on to [skill]. Tell me about a project where you used it."
Write ONLY the transition + question. No extra commentary.`;

  return chat(
    [
      { role: "system", content: ASSESSOR_SYSTEM },
      { role: "user", content: prompt },
    ],
    { model: MAIN_MODEL, temperature: 0.5, max_tokens: 150 }
  );
}

async function scoreSkill(
  skill: string,
  importance: string,
  claimedLevel: string,
  conversation: Message[],
  parsed: ParsedData
): Promise<SkillScore> {
  const skillConversation = conversation
    .filter((m) => m.skill === skill || !m.skill)
    .slice(-8)
    .map((m) => `${m.role === "assistant" ? "Interviewer" : "Candidate"}: ${m.content}`)
    .join("\n");

  const prompt = `Score the candidate's proficiency in "${skill}" based on this conversation.

Conversation:
${skillConversation}

Return JSON:
{
  "score": <1-10 integer>,
  "actual_level": "beginner|intermediate|advanced|expert",
  "evidence": "2-3 sentence explanation citing SPECIFIC things they said that justify this score",
  "gap": "none|minor|moderate|significant"
}

Scoring guide:
1-3: Awareness only
4-5: Basic usage, knows fundamentals
6-7: Working proficiency, regular usage, knows patterns
8-9: Strong proficiency, deep understanding, knows tradeoffs
10: Expert

Gap is relative to the required level for the role (${importance} skill for ${parsed.jd.role}).
Return ONLY the JSON object.`;

  const raw = await chat(
    [
      { role: "system", content: "You are a technical assessment scorer. Return only valid JSON." },
      { role: "user", content: prompt },
    ],
    { model: MAIN_MODEL, json: true, temperature: 0.2, max_tokens: 512 }
  );

  const parsed_score = JSON.parse(raw);
  return {
    skill,
    required_importance: importance as SkillScore["required_importance"],
    claimed_level: claimedLevel,
    score: parsed_score.score,
    actual_level: parsed_score.actual_level,
    evidence: parsed_score.evidence,
    gap: parsed_score.gap,
  };
}

function generateClosingMessage(name: string, scores: SkillScore[]): string {
  const avg = scores.reduce((a, b) => a + b.score, 0) / scores.length;
  const strong = scores.filter((s) => s.score >= 7).map((s) => s.skill);
  const gaps = scores.filter((s) => s.gap === "significant" || s.gap === "moderate").map((s) => s.skill);

  return `Thanks ${name}, that wraps up our skill assessment!

Here's a quick snapshot:
• Overall proficiency score: ${avg.toFixed(1)}/10
${strong.length ? `• Strengths: ${strong.join(", ")}` : ""}
${gaps.length ? `• Areas to develop: ${gaps.join(", ")}` : ""}

I'm now generating your personalised learning plan with curated resources and a week-by-week roadmap. This will take just a moment...`;
}

export function getOpeningMessage(parsed: ParsedData, skills: string[]): string {
  return `Hi ${parsed.resume.name}! I'm your AI skills assessor today.

I've reviewed the job description for **${parsed.jd.role}** and your resume. I'll be asking you a few questions across ${skills.length} key skills to get a clear picture of your proficiency.

This isn't a quiz — just a conversation. Answer honestly and share real examples from your experience. There are no trick questions.

We'll cover: ${skills.join(", ")}.

Let's begin — I'll ask you about each skill one at a time.`;
}
