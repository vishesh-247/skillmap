import { chat, FAST_MODEL, MAIN_MODEL } from "@/lib/groq";
import type { ParsedData } from "@/lib/types";

// Free tier: 6000 TPM. Keep inputs well under ~3000 chars to leave room for prompt + output.
const MAX_INPUT_CHARS = 3000;
function trim(text: string) {
  return text.length > MAX_INPUT_CHARS ? text.slice(0, MAX_INPUT_CHARS) + "\n[truncated]" : text;
}

const JD_SYSTEM = `You are an expert technical recruiter. Extract structured information from a Job Description.
Return ONLY valid JSON. Be thorough - extract ALL mentioned skills, tools, frameworks, methodologies.
Categorize skills as: "language", "framework", "cloud", "database", "tool", "methodology", "domain", "soft"
Importance: "critical" = must-have, "important" = strongly preferred, "nice-to-have" = bonus`;

const RESUME_SYSTEM = `You are an expert technical recruiter. Extract structured information from a candidate's resume.
Return ONLY valid JSON. Be precise about claimed proficiency levels based on context clues:
- "expert": 5+ years, led teams/projects, deep mentions
- "advanced": 3-5 years, significant project usage
- "intermediate": 1-3 years, mentioned in projects
- "beginner": <1 year, coursework/personal projects only
Extract evidence: the specific resume text that shows this skill.`;

export async function parseJobDescription(jdText: string): Promise<ParsedData["jd"]> {
  const prompt = `Parse this Job Description and return JSON with this exact structure:
{
  "role": "exact job title",
  "company": "company name if mentioned",
  "domain": "primary domain (e.g. Backend Engineering, Data Science, ML Engineering, Frontend, DevOps, Full Stack)",
  "experience_required": "e.g. '3-5 years'",
  "required_skills": [
    {
      "name": "skill name",
      "importance": "critical|important|nice-to-have",
      "category": "language|framework|cloud|database|tool|methodology|domain|soft"
    }
  ]
}

Job Description:
${trim(jdText)}`;

  const raw = await chat(
    [
      { role: "system", content: JD_SYSTEM },
      { role: "user", content: prompt },
    ],
    { model: MAIN_MODEL, json: true, temperature: 0.1, max_tokens: 1024 }
  );

  return JSON.parse(raw) as ParsedData["jd"];
}

export async function parseResume(resumeText: string): Promise<ParsedData["resume"]> {
  const prompt = `Parse this resume and return JSON with this exact structure:
{
  "name": "candidate full name",
  "current_role": "current or most recent job title",
  "total_experience": "e.g. '4 years'",
  "education": "highest degree + field + institution",
  "notable_projects": ["project 1 brief", "project 2 brief"],
  "candidate_skills": [
    {
      "name": "skill name",
      "claimed_level": "beginner|intermediate|advanced|expert",
      "years": 2,
      "evidence": "specific resume text proving this skill"
    }
  ]
}

Resume:
${trim(resumeText)}`;

  const raw = await chat(
    [
      { role: "system", content: RESUME_SYSTEM },
      { role: "user", content: prompt },
    ],
    { model: MAIN_MODEL, json: true, temperature: 0.1, max_tokens: 1024 }
  );

  return JSON.parse(raw) as ParsedData["resume"];
}

export async function parseBoth(jdText: string, resumeText: string): Promise<ParsedData> {
  const [jd, resume] = await Promise.all([
    parseJobDescription(jdText),
    parseResume(resumeText),
  ]);
  return { jd, resume };
}
