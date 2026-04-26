"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Target, TrendingUp, AlertTriangle, CheckCircle2, Clock, BookOpen,
  ExternalLink, ArrowRight, Star, Zap, RotateCcw, Printer, X
} from "lucide-react";
import type { LearningPlan, SkillScore, SkillLearningPlan, LearningResource } from "@/lib/types";

function ReadinessGauge({ score }: { score: number }) {
  const color = score >= 70 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";
  const strokeDash = `${(score / 100) * 220} 220`;
  return (
    <div className="relative flex items-center justify-center">
      <svg width="120" height="80" viewBox="0 0 120 80">
        <path d="M 10 70 A 50 50 0 0 1 110 70" fill="none" stroke="#ffffff15" strokeWidth="8" strokeLinecap="round" />
        <path d="M 10 70 A 50 50 0 0 1 110 70" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={strokeDash} strokeDashoffset="0" style={{ transition: "stroke-dasharray 1.5s ease" }} />
      </svg>
      <div className="absolute bottom-0 text-center">
        <div className="text-2xl font-bold" style={{ color }}>{score}</div>
        <div className="text-[10px] text-white/40">/ 100</div>
      </div>
    </div>
  );
}

function SkillScoreCard({ score }: { score: SkillScore }) {
  const gapColors = { none: "text-green-400", minor: "text-yellow-400", moderate: "text-orange-400", significant: "text-red-400" };
  const barColor = score.score >= 7 ? "bg-green-500" : score.score >= 4 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <span className="font-medium text-sm">{score.skill}</span>
          <span className={`ml-2 text-xs px-2 py-0.5 rounded-full bg-white/5 ${score.required_importance === "critical" ? "text-red-400" : score.required_importance === "important" ? "text-yellow-400" : "text-white/40"}`}>
            {score.required_importance}
          </span>
        </div>
        <span className="text-lg font-bold">{score.score}<span className="text-white/30 text-sm font-normal">/10</span></span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div className={`h-full ${barColor} rounded-full`} style={{ width: `${score.score * 10}%` }} />
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-white/40">Claimed: <span className="text-white/60">{score.claimed_level}</span></span>
        <span className="text-white/40">Assessed: <span className="text-white/60">{score.actual_level}</span></span>
        <span className={`font-medium ${gapColors[score.gap]}`}>Gap: {score.gap}</span>
      </div>
      <p className="text-xs text-white/50 leading-relaxed border-t border-white/5 pt-3">{score.evidence}</p>
    </div>
  );
}

function ResourceCard({ r }: { r: LearningResource }) {
  const typeIcons: Record<string, string> = { course: "🎓", book: "📚", documentation: "📄", project: "🛠", tutorial: "💡", video: "🎬" };
  return (
    <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/8 hover:border-violet-500/30 transition-colors">
      <span className="text-lg shrink-0">{typeIcons[r.type] ?? "📌"}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-white/90 leading-snug">{r.title}</p>
          {r.url && (
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-violet-400 hover:text-violet-300 transition-colors"
              title="Open in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
        <div className="flex items-center gap-3 mt-1 text-xs text-white/40">
          {r.platform && <span>{r.platform}</span>}
          <span>{r.estimated_hours}h</span>
          <span className={r.free ? "text-green-400" : "text-white/40"}>{r.free ? "Free" : "Paid"}</span>
        </div>
      </div>
    </div>
  );
}

function SkillPlanCard({ plan }: { plan: SkillLearningPlan }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
      <button onClick={() => setExpanded(!expanded)} className="w-full p-4 flex items-center gap-3 hover:bg-white/3 transition-colors text-left">
        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${plan.priority === 1 ? "bg-red-500/20 text-red-400" : plan.priority <= 3 ? "bg-yellow-500/20 text-yellow-400" : "bg-white/10 text-white/50"}`}>
          {plan.priority}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-sm">{plan.skill}</span>
            {plan.is_adjacent && (
              <span className="text-xs px-2 py-0.5 bg-violet-600/15 text-violet-400 rounded-full border border-violet-500/20 flex items-center gap-1">
                <Zap className="w-2.5 h-2.5" /> Adjacent
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 mt-1 text-xs text-white/40">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{plan.estimated_weeks}w · {plan.weekly_hours}h/wk</span>
            <span>{plan.current_score}/10 → {plan.target_score}/10</span>
          </div>
        </div>
        <ArrowRight className={`w-4 h-4 text-white/30 transition-transform ${expanded ? "rotate-90" : ""}`} />
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-4 border-t border-white/8">
          {plan.adjacent_from.length > 0 && (
            <div className="pt-3 text-xs text-violet-300/80">
              <Zap className="w-3 h-3 inline mr-1" />
              Easier to learn because you know: {plan.adjacent_from.join(", ")}
            </div>
          )}

          {plan.milestones.length > 0 && (
            <div>
              <p className="text-xs text-white/40 uppercase tracking-wider mb-2 font-medium">Milestones</p>
              <div className="space-y-1.5">
                {plan.milestones.map((m, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-white/70">
                    <div className="w-4 h-4 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-[9px] text-violet-400 shrink-0 mt-0.5">{i + 1}</div>
                    {m}
                  </div>
                ))}
              </div>
            </div>
          )}

          {plan.resources.length > 0 && (
            <div>
              <p className="text-xs text-white/40 uppercase tracking-wider mb-2 font-medium">Curated Resources</p>
              <div className="space-y-2">
                {plan.resources.map((r, i) => <ResourceCard key={i} r={r} />)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ConfirmModal({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      <div className="bg-[#111] border border-white/15 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-base">Start a new assessment?</h3>
            <p className="text-sm text-white/50 mt-1">This will clear your current report and scores permanently.</p>
          </div>
          <button onClick={onCancel} className="text-white/40 hover:text-white/70 transition-colors ml-4 shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2 text-sm border border-white/15 rounded-xl text-white/60 hover:text-white/90 hover:border-white/30 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2 text-sm bg-red-600/80 hover:bg-red-600 rounded-xl text-white font-medium transition-colors"
          >
            Yes, start over
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ReportPage() {
  const router = useRouter();
  const [plan, setPlan] = useState<LearningPlan | null>(null);
  const [scores, setScores] = useState<SkillScore[]>([]);
  const [showConfirmNew, setShowConfirmNew] = useState(false);

  useEffect(() => {
    const planData = sessionStorage.getItem("skillmap_plan");
    const scoresData = sessionStorage.getItem("skillmap_scores");
    if (!planData) { router.push("/"); return; }
    setPlan(JSON.parse(planData));
    if (scoresData) setScores(JSON.parse(scoresData));
  }, [router]);

  function handleNewAssessment() {
    sessionStorage.clear();
    router.push("/");
  }

  function handlePrint() {
    window.print();
  }

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const readinessColor = plan.overall_readiness_score >= 70 ? "text-green-400" : plan.overall_readiness_score >= 50 ? "text-yellow-400" : "text-red-400";

  return (
    <>
      {showConfirmNew && (
        <ConfirmModal
          onConfirm={handleNewAssessment}
          onCancel={() => setShowConfirmNew(false)}
        />
      )}

      <div className="min-h-screen max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8 no-print">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
            <Target className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold">SkillMap</span>
          <span className="text-white/30 text-sm">Assessment Report</span>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors px-3 py-1.5 border border-white/10 rounded-lg hover:border-white/20"
            >
              <Printer className="w-3.5 h-3.5" /> Export PDF
            </button>
            <button
              onClick={() => setShowConfirmNew(true)}
              className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> New assessment
            </button>
          </div>
        </div>

        {/* Hero summary */}
        <div className="bg-gradient-to-br from-violet-600/15 to-indigo-600/10 border border-violet-500/20 rounded-2xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="flex-1">
              <h1 className="text-xl font-bold mb-1">{plan.candidate_name}</h1>
              <p className="text-white/50 text-sm mb-4">Assessment for <span className="text-white/80">{plan.target_role}</span></p>
              <div className={`inline-flex items-center gap-2 text-sm font-medium ${readinessColor} bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-4`}>
                <Star className="w-4 h-4" />
                {plan.readiness_label}
              </div>
              <p className="text-sm text-white/65 leading-relaxed">{plan.executive_summary}</p>
            </div>
            <div className="flex flex-col items-center shrink-0">
              <ReadinessGauge score={plan.overall_readiness_score} />
              <p className="text-xs text-white/40 mt-1">Job readiness</p>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { icon: <AlertTriangle className="w-4 h-4 text-red-400" />, label: "Critical gaps", value: plan.critical_gaps.length, color: "text-red-400" },
            { icon: <CheckCircle2 className="w-4 h-4 text-green-400" />, label: "Strengths", value: plan.strengths.length, color: "text-green-400" },
            { icon: <Clock className="w-4 h-4 text-yellow-400" />, label: "Est. weeks", value: plan.total_estimated_weeks, color: "text-yellow-400" },
            { icon: <BookOpen className="w-4 h-4 text-violet-400" />, label: "Skills to develop", value: plan.skill_plans.length, color: "text-violet-400" },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
              <div className="flex justify-center mb-1">{s.icon}</div>
              <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-white/40">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Strengths + Gaps */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-green-500/5 border border-green-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium text-green-400">Strengths</span>
            </div>
            <ul className="space-y-1.5">
              {plan.strengths.map((s, i) => (
                <li key={i} className="text-sm text-white/70 flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">•</span>{s}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-red-500/5 border border-red-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <span className="text-sm font-medium text-red-400">Critical gaps to address</span>
            </div>
            {plan.critical_gaps.length ? (
              <ul className="space-y-1.5">
                {plan.critical_gaps.map((g, i) => (
                  <li key={i} className="text-sm text-white/70 flex items-start gap-2">
                    <span className="text-red-500 mt-0.5">•</span>{g}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-white/40">No critical gaps — great shape!</p>
            )}
          </div>
        </div>

        {/* Skill assessment breakdown */}
        {scores.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-violet-400" />
              <h2 className="font-semibold">Skill Assessment Breakdown</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {scores.map((s) => <SkillScoreCard key={s.skill} score={s} />)}
            </div>
          </div>
        )}

        {/* Learning roadmap */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-4 h-4 text-violet-400" />
            <h2 className="font-semibold">Personalised Learning Roadmap</h2>
            <span className="text-xs text-white/40 ml-auto">{plan.total_estimated_weeks} weeks total</span>
          </div>

          {plan.recommended_focus_order.length > 0 && (
            <div className="bg-violet-600/10 border border-violet-500/20 rounded-xl p-4 mb-4 flex items-start gap-3">
              <Zap className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-violet-300 mb-1">Recommended focus order</p>
                <p className="text-xs text-white/60">{plan.recommended_focus_order.join(" → ")}</p>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {plan.skill_plans.map((sp) => <SkillPlanCard key={sp.skill} plan={sp} />)}
          </div>
        </div>

        <div className="text-center text-xs text-white/25 pb-8 space-y-1">
          <p>Generated by <span className="text-white/40 font-medium">SkillMap AI</span> · Powered by Groq (llama-3.3-70b)</p>
          <p>Built by <span className="text-white/40 font-medium">Vishesh Mahesh Jain</span> · Catalyst AI Hackathon 2026 · deccan.ai</p>
        </div>
      </div>
    </>
  );
}
