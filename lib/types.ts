export interface Skill {
  name: string;
  importance: "critical" | "important" | "nice-to-have";
  category: string;
}

export interface CandidateSkill {
  name: string;
  claimed_level: "beginner" | "intermediate" | "advanced" | "expert";
  years?: number;
  evidence: string; // what in resume shows this
}

export interface ParsedData {
  jd: {
    role: string;
    company?: string;
    required_skills: Skill[];
    experience_required?: string;
    domain: string;
  };
  resume: {
    name: string;
    current_role?: string;
    total_experience?: string;
    candidate_skills: CandidateSkill[];
    education?: string;
    notable_projects?: string[];
  };
}

export interface AssessmentQuestion {
  skill: string;
  question: string;
  type: "open" | "depth" | "scenario" | "tradeoff";
  difficulty: "basic" | "intermediate" | "advanced";
}

export interface SkillScore {
  skill: string;
  required_importance: "critical" | "important" | "nice-to-have";
  score: number; // 1-10
  claimed_level: string;
  actual_level: string;
  evidence: string; // why this score
  gap: "none" | "minor" | "moderate" | "significant";
}

export interface AssessmentState {
  parsed: ParsedData;
  conversation: Message[];
  current_skill_index: number;
  skills_to_assess: string[];
  scores: SkillScore[];
  phase: "assessing" | "complete";
  questions_asked_for_current_skill: number;
}

export interface Message {
  role: "assistant" | "user";
  content: string;
  skill?: string;
  score?: SkillScore;
}

export interface LearningResource {
  title: string;
  type: "course" | "book" | "documentation" | "project" | "tutorial" | "video";
  url?: string;
  platform?: string;
  estimated_hours: number;
  level: "beginner" | "intermediate" | "advanced";
  free: boolean;
}

export interface SkillLearningPlan {
  skill: string;
  priority: number; // 1 = highest
  current_score: number;
  target_score: number;
  is_adjacent: boolean; // learnable from existing skills
  adjacent_from: string[]; // which existing skills make this easier
  estimated_weeks: number;
  weekly_hours: number;
  resources: LearningResource[];
  milestones: string[];
}

export interface LearningPlan {
  candidate_name: string;
  target_role: string;
  overall_readiness_score: number; // 0-100
  readiness_label: string; // "Strong candidate", "Needs 3 months prep", etc.
  critical_gaps: string[];
  strengths: string[];
  skill_plans: SkillLearningPlan[];
  total_estimated_weeks: number;
  recommended_focus_order: string[];
  executive_summary: string;
}
