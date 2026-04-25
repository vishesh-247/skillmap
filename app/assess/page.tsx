"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Send, Loader2, Target, CheckCircle2, Circle } from "lucide-react";
import type { AssessmentState, Message, SkillScore, ParsedData } from "@/lib/types";

function SkillBadge({ skill, status }: { skill: string; status: "pending" | "active" | "done" }) {
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
      status === "done" ? "bg-green-500/15 text-green-400 border border-green-500/20" :
      status === "active" ? "bg-violet-600/20 text-violet-300 border border-violet-500/30" :
      "bg-white/5 text-white/40 border border-white/10"
    }`}>
      {status === "done" ? <CheckCircle2 className="w-3 h-3" /> : <Circle className="w-3 h-3" />}
      {skill}
    </div>
  );
}

function ScoreBar({ score, label }: { score: number; label?: string }) {
  const color = score >= 7 ? "bg-green-500" : score >= 4 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="space-y-1">
      {label && <div className="flex justify-between text-xs text-white/50"><span>{label}</span><span className="text-white/80 font-medium">{score}/10</span></div>}
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${score * 10}%` }} />
      </div>
    </div>
  );
}

export default function AssessPage() {
  const router = useRouter();
  const [parsed, setParsed] = useState<ParsedData | null>(null);
  const [skills, setSkills] = useState<string[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState<AssessmentState | null>(null);
  const [generatingPlan, setGeneratingPlan] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const parsedData = sessionStorage.getItem("skillmap_parsed");
    const skillsData = sessionStorage.getItem("skillmap_skills");
    const openingMsg = sessionStorage.getItem("skillmap_opening");

    if (!parsedData || !skillsData || !openingMsg) {
      router.push("/");
      return;
    }

    const p = JSON.parse(parsedData) as ParsedData;
    const s = JSON.parse(skillsData) as string[];
    setParsed(p);
    setSkills(s);

    const initialState: AssessmentState = {
      parsed: p,
      conversation: [],
      current_skill_index: 0,
      skills_to_assess: s,
      scores: [],
      phase: "assessing",
      questions_asked_for_current_skill: 0,
    };
    setState(initialState);

    const openingWithQuestion = openingMsg;
    setMessages([{ role: "assistant", content: openingWithQuestion, skill: s[0] }]);

    // Get first question
    fetchNextQuestion({ ...initialState, conversation: [{ role: "assistant", content: openingWithQuestion }] });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchNextQuestion = useCallback(async (currentState: AssessmentState) => {
    setLoading(true);
    try {
      const res = await fetch("/api/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentState),
      });
      const data = await res.json();

      const currentSkill = currentState.skills_to_assess[currentState.current_skill_index];
      const newMsg: Message = { role: "assistant", content: data.message, skill: currentSkill };

      let newState = { ...currentState };

      if (data.completed_skill_score) {
        newState = {
          ...newState,
          scores: [...newState.scores, data.completed_skill_score],
          current_skill_index: newState.current_skill_index + 1,
          questions_asked_for_current_skill: 0,
        };
      }

      if (data.is_assessment_complete) {
        newState = { ...newState, phase: "complete" };
        setMessages((prev) => [...prev, newMsg]);
        setState(newState);
        sessionStorage.setItem("skillmap_scores", JSON.stringify(newState.scores));
        // Generate plan
        setGeneratingPlan(true);
        const planRes = await fetch("/api/plan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ parsed: currentState.parsed, scores: newState.scores }),
        });
        const { plan } = await planRes.json();
        sessionStorage.setItem("skillmap_plan", JSON.stringify(plan));
        router.push("/report");
        return;
      }

      setMessages((prev) => [...prev, newMsg]);
      setState({ ...newState, conversation: [...newState.conversation, newMsg] });
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }, [router]);

  async function handleSend() {
    if (!input.trim() || loading || !state) return;

    const userMsg: Message = { role: "user", content: input.trim(), skill: state.skills_to_assess[state.current_skill_index] };
    const newConversation = [...state.conversation, ...messages.slice(-1), userMsg];
    const newState: AssessmentState = {
      ...state,
      conversation: newConversation,
      questions_asked_for_current_skill: state.questions_asked_for_current_skill + 1,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setState(newState);
    await fetchNextQuestion(newState);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  const currentSkillIndex = state?.current_skill_index ?? 0;
  const completedSkills = state?.scores.map((s) => s.skill) ?? [];

  if (generatingPlan) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <div className="w-12 h-12 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-white/60">Generating your personalised learning plan...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col max-w-4xl mx-auto px-4">
      {/* Header */}
      <div className="border-b border-white/10 py-4 flex items-center gap-3">
        <div className="w-7 h-7 bg-violet-600 rounded-lg flex items-center justify-center shrink-0">
          <Target className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="font-bold text-sm">SkillMap</span>
        {parsed && (
          <span className="text-white/40 text-sm ml-2">
            Assessing for <span className="text-white/70">{parsed.jd.role}</span>
          </span>
        )}
      </div>

      <div className="flex flex-1 gap-6 py-6">
        {/* Sidebar */}
        <aside className="w-48 shrink-0 hidden sm:block">
          <p className="text-xs text-white/40 uppercase tracking-wider mb-3 font-medium">Skills</p>
          <div className="space-y-2">
            {skills.map((skill, i) => (
              <SkillBadge
                key={skill}
                skill={skill}
                status={completedSkills.includes(skill) ? "done" : i === currentSkillIndex ? "active" : "pending"}
              />
            ))}
          </div>

          {state && state.scores.length > 0 && (
            <div className="mt-6 space-y-3">
              <p className="text-xs text-white/40 uppercase tracking-wider font-medium">Scores</p>
              {state.scores.map((s) => (
                <ScoreBar key={s.skill} score={s.score} label={s.skill} />
              ))}
            </div>
          )}
        </aside>

        {/* Chat */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto space-y-4 pb-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 bg-violet-600 rounded-full flex items-center justify-center shrink-0 mr-3 mt-0.5">
                    <Target className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
                <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-violet-600 text-white rounded-tr-sm"
                    : "bg-white/8 border border-white/10 text-white/90 rounded-tl-sm"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="w-7 h-7 bg-violet-600 rounded-full flex items-center justify-center shrink-0 mr-3 mt-0.5">
                  <Target className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="bg-white/8 border border-white/10 px-4 py-3 rounded-2xl rounded-tl-sm">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          {state?.phase !== "complete" && (
            <div className="border-t border-white/10 pt-4">
              <div className="flex gap-3 items-end bg-white/5 border border-white/10 rounded-2xl p-3 focus-within:border-violet-500/40 transition-colors">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Share your experience..."
                  rows={2}
                  className="flex-1 bg-transparent text-sm text-white/90 placeholder-white/25 resize-none focus:outline-none leading-relaxed"
                  disabled={loading}
                />
                <button
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="w-9 h-9 bg-violet-600 hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-colors shrink-0"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-white/25 mt-2 text-center">Enter to send · Shift+Enter for new line</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
