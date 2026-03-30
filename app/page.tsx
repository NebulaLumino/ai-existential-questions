"use client";

import { useState } from "react";

export default function ExistentialQuestions() {
  const [stage, setStage] = useState("adulthood");
  const [custom, setCustom] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const handleGenerate = async () => {
    const context = stage === "custom" ? custom : stage;
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const prompt = `You are an existential philosopher, depth psychologist, and meaning counselor. Generate profound questions and a meaning-building framework for someone navigating: "${context}".

## Life Stage / Situation
${context}

## Generate ALL of the following sections:

### THE EXISTENTIAL QUESTIONS THIS STAGE ASKS
[At this life stage, certain questions become unavoidable. Present 8-12 deeply probing existential questions that are most urgent and relevant here. These are not rhetorical — they're questions that demand personal answers and have real stakes. Number them. Each should be a sentence that the person genuinely sits with.]

### THE EXISTENTIAL CHALLENGES OF THIS STAGE
[4-6 core existential tensions or challenges characteristic of this stage. For each:]
- **The tension** (what it is, precisely)
- **Why it matters** (what's at stake)
- **The trap** (how people typically avoid or mishandle it)
- **The opening** (how confronting it directly creates meaning)

### MEANING ARCHITECTURE
[Build a personal "meaning framework" tailored to this stage:]
- What are the sources of meaning most available at this stage?
- What commitments are most worth making?
- What legacy or contribution is within reach?
- What relationships deserve prioritized attention?

### THE PHILOSOPHICAL TRADITIONS ON YOUR SIDE
[How do these philosophical traditions speak to the challenges of ${context}?]
- **Existentialism** (Kierkegaard, Sartre, Camus, de Beauvoir) — freedom, authenticity, the absurd
- **Viktor Frankl's Logotherapy** — meaning as survival and transcendence
- **Buddhist philosophy** — impermanence, suffering, and the path
- **American pragmatism** (James, Dewey) — meaning as what works in lived experience

### A MEDITATION ON ${context.toUpperCase()}
[Write a 300-400 word philosophical meditation — something between a essay and a poem — addressed to someone living through ${context}. It should name what is difficult, acknowledge the weight of it, and point toward something real that can be found or built within it.]

### TEN PROMPTS FOR DEEPER INQUIRY
[Ten journal-style or conversation-style questions to take the inquiry deeper. These should be specific to ${context}, not generic self-help questions.]

### THE COURAGE REQUIRED
[What kind of courage does this stage demand? Name it precisely. What is the person being asked to be brave about?]

### CLOSING
[A single, honest, unsentimental sentence that someone navigating ${context} could hold as a quiet truth. Not platitude — a real insight.]

Use markdown. Be honest and serious. This is philosophy, not self-help.`;
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch { setOutput("Error connecting to generation service."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-2xl">🌌</div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              Existential Question Generator
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Pick a life stage or situation and receive profound existential questions and a meaning-building framework — for navigating life's deepest territory.
          </p>
        </div>

        <div className="flex gap-1 bg-gray-800/50 rounded-xl p-1 mb-6 max-w-md mx-auto border border-gray-700">
          {(["form", "output"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-blue-500/20 text-blue-400 border border-blue-500/40" : "text-gray-400 hover:text-gray-200"}`}>
              {tab === "form" ? "📝 Input" : "📖 Output"}
            </button>
          ))}
        </div>

        {activeTab === "form" && (
          <div className="space-y-5 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-3">Life Stage or Situation</label>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {[
                  { value: "adolescence", label: "🌱 Adolescence" },
                  { value: "early-adulthood", label: "🌿 Early Adulthood" },
                  { value: "midlife", label: "🍂 Midlife" },
                  { value: "later-life", label: "🌳 Later Life" },
                ].map((opt) => (
                  <button key={opt.value} onClick={() => setStage(opt.value)} className={`py-2 px-3 rounded-xl border text-sm transition-all ${stage === opt.value ? "border-blue-500/60 bg-blue-500/10 text-blue-400" : "border-gray-600 bg-gray-900/60 text-gray-400 hover:border-gray-500"}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "grief-loss", label: "💔 Grief & Loss" },
                  { value: "career-transition", label: "🔀 Career Transition" },
                  { value: "custom", label: "✏️ Custom..." },
                ].map((opt) => (
                  <button key={opt.value} onClick={() => setStage(opt.value)} className={`py-2 px-3 rounded-xl border text-sm transition-all ${stage === opt.value ? "border-blue-500/60 bg-blue-500/10 text-blue-400" : "border-gray-600 bg-gray-900/60 text-gray-400 hover:border-gray-500"}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
              {stage === "custom" && (
                <textarea value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Describe your specific situation..." rows={2} className="w-full mt-3 bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition-all resize-none" />
              )}
            </div>

            <button onClick={handleGenerate} disabled={(stage === "custom" ? !custom.trim() : !stage) || loading} className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-blue-500/20 to-blue-600/20 border border-blue-500/50 text-blue-400 hover:from-blue-500/30 hover:to-blue-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {loading ? "⟳ Generating existential inquiry..." : "🌌 Generate Existential Questions"}
            </button>
          </div>
        )}

        {activeTab === "output" && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="bg-gray-800/50 rounded-2xl p-12 border border-gray-700 text-center">
                <div className="text-4xl mb-4 animate-pulse">🌌</div>
                <p className="text-gray-400 text-sm">Navigating the existential territory...</p>
              </div>
            ) : output ? (
              <div className="bg-gray-800/50 rounded-2xl border border-gray-700">
                <div className="p-6"><div className="text-gray-100 leading-relaxed whitespace-pre-wrap font-mono text-xs" style={{ fontFamily: "monospace" }}>{output}</div></div>
                <div className="px-6 pb-4"><button onClick={() => setActiveTab("form")} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">← New inquiry</button></div>
              </div>
            ) : (
              <div className="text-center text-gray-600 py-16 text-sm">Your existential framework will appear here...</div>
            )}
          </div>
        )}
        <p className="text-center text-gray-600 text-xs mt-8">Powered by DeepSeek · Cycle 49 · Existentialism</p>
      </div>
    </div>
  );
}
