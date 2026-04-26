import { chat, MAIN_MODEL } from "@/lib/groq";
import type { ParsedData, SkillScore, LearningPlan } from "@/lib/types";
import { getCuratedResources, getSearchUrl } from "@/lib/resources";

const PLANNER_SYSTEM = `You are a senior learning architect and career coach specializing in technical skill development.
You create highly personalised, realistic learning plans with curated real resources.

Key principles:
- Focus on ADJACENT skills: what the candidate can realistically learn fastest given what they already know
- Prioritize by impact on job readiness (critical gaps first)
- Resources must be REAL and well-known (Coursera, Udemy, official docs, freeCodeCamp, roadmap.sh, etc.)
- Time estimates must be REALISTIC based on the candidate's existing knowledge
- Week-by-week plans must be specific and actionable
- A candidate who knows Python can learn Pandas faster than someone starting from scratch — reflect this

Adjacent skill examples:
- Knows Python → adjacent to: Pandas, NumPy, FastAPI, Django, SQLAlchemy, pytest
- Knows JavaScript → adjacent to: TypeScript, React, Node.js, Express, Next.js
- Knows React → adjacent to: Next.js, Redux, React Query, GraphQL
- Knows SQL → adjacent to: PostgreSQL, dbt, BigQuery, data modeling
- Knows Java → adjacent to: Spring Boot, Kotlin, Maven/Gradle, JUnit
- Knows AWS → adjacent to: Terraform, Docker, Kubernetes, serverless
- Knows ML basics → adjacent to: MLOps, Kubeflow, MLflow, feature stores
- Knows Git → adjacent to: CI/CD, GitHub Actions, Docker
- Knows Docker → adjacent to: Kubernetes, Docker Compose, container registries`;

export async function generateLearningPlan(
  parsed: ParsedData,
  scores: SkillScore[]
): Promise<LearningPlan> {
  const candidateSkillNames = parsed.resume.candidate_skills.map((s) => s.name);
  const strongSkills = scores.filter((s) => s.score >= 7).map((s) => s.skill);
  const allStrengths = [...new Set([...candidateSkillNames, ...strongSkills])];

  const gapSkills = scores
    .filter((s) => s.gap !== "none")
    .sort((a, b) => {
      const importanceOrder = { critical: 0, important: 1, "nice-to-have": 2 };
      const gapOrder = { significant: 0, moderate: 1, minor: 2, none: 3 };
      return (
        importanceOrder[a.required_importance] - importanceOrder[b.required_importance] ||
        gapOrder[a.gap] - gapOrder[b.gap]
      );
    });

  // Also include unassessed critical skills
  const unassessedCritical = parsed.jd.required_skills
    .filter(
      (s) =>
        s.importance === "critical" &&
        !scores.find((sc) => sc.skill.toLowerCase() === s.name.toLowerCase())
    )
    .map((s) => s.name);

  const prompt = `Generate a detailed personalised learning plan for this candidate.

CANDIDATE PROFILE:
Name: ${parsed.resume.name}
Current role: ${parsed.resume.current_role ?? "Not specified"}
Experience: ${parsed.resume.total_experience ?? "Not specified"}
Education: ${parsed.resume.education ?? "Not specified"}
Strong existing skills: ${allStrengths.join(", ")}
Notable projects: ${parsed.resume.notable_projects?.join("; ") ?? "Not mentioned"}

TARGET ROLE: ${parsed.jd.role}${parsed.jd.company ? ` at ${parsed.jd.company}` : ""}
Domain: ${parsed.jd.domain}

SKILL ASSESSMENT RESULTS:
${scores.map((s) => `- ${s.skill}: ${s.score}/10 (${s.actual_level}) | Gap: ${s.gap} | ${s.evidence}`).join("\n")}

UNASSESSED REQUIRED SKILLS (also need to be included):
${unassessedCritical.length ? unassessedCritical.join(", ") : "None"}

Return a JSON object with this exact structure:
{
  "candidate_name": "${parsed.resume.name}",
  "target_role": "${parsed.jd.role}",
  "overall_readiness_score": <0-100 integer>,
  "readiness_label": "<e.g. 'Strong candidate — minor gaps only', 'Needs 2-3 months of focused prep', 'Solid foundation — 1 month to job-ready'>",
  "critical_gaps": ["list of skills with significant gaps that block the role"],
  "strengths": ["list of 3-5 genuine strengths to highlight"],
  "executive_summary": "3-4 sentence paragraph: overall assessment, key strengths, main development areas, realistic timeline",
  "recommended_focus_order": ["ordered list of skills to learn, most impactful first"],
  "total_estimated_weeks": <integer>,
  "skill_plans": [
    {
      "skill": "skill name",
      "priority": <1=highest>,
      "current_score": <score from assessment or 0 if unassessed>,
      "target_score": <realistic target for the role, usually 7-8>,
      "is_adjacent": <true if learnable faster from existing skills>,
      "adjacent_from": ["existing skills that make this easier to learn"],
      "estimated_weeks": <realistic integer>,
      "weekly_hours": <hours per week recommended, 5-15>,
      "milestones": ["week 1: milestone", "week 2: milestone", "final: milestone"],
      "resources": [
        {
          "title": "exact resource name",
          "type": "course|book|documentation|project|tutorial|video",
          "url": "real URL if known",
          "platform": "Coursera|Udemy|YouTube|official docs|freeCodeCamp|roadmap.sh|etc.",
          "estimated_hours": <integer>,
          "level": "beginner|intermediate|advanced",
          "free": <boolean>
        }
      ]
    }
  ]
}

IMPORTANT:
- Only include skill plans for skills that have gaps (score < 8) or are unassessed
- Resources must be REAL and CURATED — not generic. Cite specific well-known resources.
- Adjacent skills should have shorter time estimates if the candidate has the prerequisite skills
- Be honest about timeline — don't undersell the effort required
- Return ONLY the JSON object`;

  const raw = await chat(
    [
      { role: "system", content: PLANNER_SYSTEM },
      { role: "user", content: prompt },
    ],
    { model: MAIN_MODEL, json: true, temperature: 0.3, max_tokens: 4096 }
  );

  const plan = JSON.parse(raw) as LearningPlan;

  // Replace LLM-hallucinated resource URLs with curated verified ones
  for (const skillPlan of plan.skill_plans) {
    const curated = getCuratedResources(skillPlan.skill);
    if (curated && curated.length > 0) {
      skillPlan.resources = curated;
    } else {
      // Fallback: replace hallucinated URLs with real search URLs that always work
      skillPlan.resources = skillPlan.resources.map((r) => ({
        ...r,
        url: getSearchUrl(skillPlan.skill, r.type),
      }));
    }
  }

  return plan;
}
