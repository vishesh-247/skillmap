"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Upload, FileText, Briefcase, ArrowRight, Loader2, Zap, Target, BookOpen } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [jdText, setJdText] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState<"jd" | "resume" | null>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"jd" | "resume">("jd");
  const jdFileRef = useRef<HTMLInputElement>(null);
  const resumeFileRef = useRef<HTMLInputElement>(null);

  async function handleFileUpload(file: File, type: "jd" | "resume") {
    setUploading(type);
    setError("");
    try {
      let text = "";
      if (file.name.toLowerCase().endsWith(".pdf")) {
        // Parse PDF client-side using pdfjs-dist — fast, no server needed
        const { extractTextFromPDF } = await import("@/lib/pdf-client");
        text = await extractTextFromPDF(file);
      } else {
        // Read .txt files directly in browser
        text = await file.text();
      }
      if (!text.trim()) throw new Error("File appears to be empty");
      if (type === "jd") setJdText(text);
      else setResumeText(text);
    } catch (e) {
      setError(`Failed to read file: ${(e as Error).message}`);
    } finally {
      setUploading(null);
    }
  }

  async function handleStart() {
    if (!jdText.trim() || !resumeText.trim()) {
      setError("Please provide both the job description and resume.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const form = new FormData();
      form.append("jd_text", jdText);
      form.append("resume_text", resumeText);

      const res = await fetch("/api/parse", { method: "POST", body: form });
      if (!res.ok) throw new Error("Parsing failed");
      const data = await res.json();

      sessionStorage.setItem("skillmap_parsed", JSON.stringify(data.parsed));
      sessionStorage.setItem("skillmap_skills", JSON.stringify(data.skillsToAssess));
      sessionStorage.setItem("skillmap_opening", data.openingMessage);

      router.push("/assess");
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
            <Target className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">SkillMap</span>
          <span className="text-xs text-white/40 ml-2 border border-white/10 rounded px-2 py-0.5">AI-Powered</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        {/* Hero */}
        <div className="text-center mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-violet-600/10 border border-violet-500/20 rounded-full px-4 py-1.5 text-sm text-violet-400 mb-6">
            <Zap className="w-3.5 h-3.5" />
            Conversational skill assessment — not a form
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            Know your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
              real skill gaps
            </span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Upload a job description and your resume. An AI interviewer will assess your actual proficiency
            through conversation — then build a personalised, week-by-week learning roadmap.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { icon: <Zap className="w-3.5 h-3.5" />, label: "Adaptive questioning" },
            { icon: <Target className="w-3.5 h-3.5" />, label: "Evidence-based scoring" },
            { icon: <BookOpen className="w-3.5 h-3.5" />, label: "Adjacent skills roadmap" },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-sm text-white/70">
              {f.icon}
              {f.label}
            </div>
          ))}
        </div>

        {/* Main card */}
        <div className="w-full max-w-2xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-white/10">
            <button
              onClick={() => setActiveTab("jd")}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors ${activeTab === "jd" ? "text-white border-b-2 border-violet-500 bg-violet-600/5" : "text-white/50 hover:text-white/80"}`}
            >
              <Briefcase className="w-4 h-4" />
              Job Description
              {jdText && <span className="w-2 h-2 bg-green-500 rounded-full" />}
            </button>
            <button
              onClick={() => setActiveTab("resume")}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors ${activeTab === "resume" ? "text-white border-b-2 border-violet-500 bg-violet-600/5" : "text-white/50 hover:text-white/80"}`}
            >
              <FileText className="w-4 h-4" />
              Resume
              {resumeText && <span className="w-2 h-2 bg-green-500 rounded-full" />}
            </button>
          </div>

          <div className="p-6">
            {activeTab === "jd" ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-white/60">Paste the job description</label>
                  <button
                    onClick={() => jdFileRef.current?.click()}
                    disabled={uploading === "jd"}
                    className="flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 transition-colors disabled:opacity-50"
                  >
                    {uploading === "jd" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    {uploading === "jd" ? "Extracting..." : "Upload PDF/TXT"}
                  </button>
                </div>
                <input ref={jdFileRef} type="file" accept=".pdf,.txt" className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], "jd")} />
                <textarea
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder="Paste the full job description here, including required skills, responsibilities, and qualifications..."
                  className="w-full h-48 bg-black/30 border border-white/10 rounded-xl p-4 text-sm text-white/90 placeholder-white/20 resize-none focus:outline-none focus:border-violet-500/50 transition-colors"
                />
                {jdText && (
                  <button onClick={() => setActiveTab("resume")} className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 transition-colors">
                    Next: Add resume <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-white/60">Paste your resume</label>
                  <button
                    onClick={() => resumeFileRef.current?.click()}
                    disabled={uploading === "resume"}
                    className="flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 transition-colors disabled:opacity-50"
                  >
                    {uploading === "resume" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    {uploading === "resume" ? "Extracting..." : "Upload PDF/TXT"}
                  </button>
                </div>
                <input ref={resumeFileRef} type="file" accept=".pdf,.txt" className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], "resume")} />
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your resume text here, including your experience, projects, skills, and education..."
                  className="w-full h-48 bg-black/30 border border-white/10 rounded-xl p-4 text-sm text-white/90 placeholder-white/20 resize-none focus:outline-none focus:border-violet-500/50 transition-colors"
                />
              </div>
            )}
          </div>

          {error && (
            <div className="mx-6 mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">
              {error}
            </div>
          )}

          <div className="px-6 pb-6">
            <button
              onClick={handleStart}
              disabled={loading || !jdText.trim() || !resumeText.trim()}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl font-medium transition-all duration-200 text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analysing your profile...
                </>
              ) : (
                <>
                  Start Assessment
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
            {(!jdText || !resumeText) && (
              <p className="text-center text-xs text-white/30 mt-3">
                Fill in both tabs to continue
              </p>
            )}
          </div>
        </div>

        <p className="text-xs text-white/30 mt-6">Takes 5–10 minutes · No account required · Free</p>

        <footer className="mt-10 text-center text-xs text-white/20 space-y-1">
          <p>Built by <span className="text-white/40 font-medium">Vishesh Mahesh Jain</span> · Catalyst AI Hackathon 2026 · deccan.ai</p>
          <p>Powered by Groq · llama-3.3-70b-versatile</p>
        </footer>
      </main>
    </div>
  );
}
