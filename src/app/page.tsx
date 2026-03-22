"use client";
import { useState } from "react";

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("### ")) return <h3 key={i} className="text-lg font-bold text-white mt-6 mb-2">{trimmed.replace("### ","")}</h3>;
    if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-amber-300 mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
    if (/^\|.+\|$/.test(trimmed)) return <div key={i} className="text-slate-300 text-xs font-mono overflow-x-auto my-0.5">{trimmed}</div>;
    if (trimmed === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
  });
}

export default function Home() {
  const [customerName, setCustomerName] = useState("");
  const [product, setProduct] = useState("");
  const [contractValue, setContractValue] = useState("");
  const [usageData, setUsageData] = useState("");
  const [supportHistory, setSupportHistory] = useState("");
  const [relationshipNotes, setRelationshipNotes] = useState("");
  const [executiveSponsor, setExecutiveSponsor] = useState("");
  const [contractTimeline, setContractTimeline] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!customerName.trim() || !product.trim()) { setError("Customer name and product are required."); return; }
    setLoading(true); setError(""); setResult(""); setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerName, product, contractValue, usageData, supportHistory, relationshipNotes, executiveSponsor, contractTimeline }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Generation failed."); return; }
      setResult(data.result); setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">📋</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI Customer Health Check</h1>
            <p className="text-xs text-slate-400">QBR preparation · Strategic value · DeepSeek</p>
          </div>
        </div>
      </header>
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Customer Data for QBR</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs text-slate-400 mb-1">Customer Name</label>
              <input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Acme Corporation"
                className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-500" /></div>
            <div><label className="block text-xs text-slate-400 mb-1">Product</label>
              <input value={product} onChange={e => setProduct(e.target.value)} placeholder="Enterprise Plan"
                className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-500" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs text-slate-400 mb-1">Contract Value (ARR)</label>
              <input value={contractValue} onChange={e => setContractValue(e.target.value)} placeholder="e.g., $48,000/year"
                className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-500" /></div>
            <div><label className="block text-xs text-slate-400 mb-1">Contract Timeline</label>
              <input value={contractTimeline} onChange={e => setContractTimeline(e.target.value)} placeholder="e.g., Renewal March 2026, upsell opportunity"
                className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-500" /></div>
          </div>
          <div><label className="block text-xs text-slate-400 mb-1">Usage Data</label>
          <textarea value={usageData} onChange={e => setUsageData(e.target.value)} rows={2}
            placeholder="e.g., DAU/MAU 52%, 9/14 features adopted, 2x weekly logins, strong API usage"
            className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-500 resize-none" /></div>
          <div><label className="block text-xs text-slate-400 mb-1">Support History</label>
          <textarea value={supportHistory} onChange={e => setSupportHistory(e.target.value)} rows={2}
            placeholder="e.g., 2 P2 tickets resolved quickly, avg CSAT 4.5/5, no escalations"
            className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-500 resize-none" /></div>
          <div><label className="block text-xs text-slate-400 mb-1">Relationship Notes</label>
          <textarea value={relationshipNotes} onChange={e => setRelationshipNotes(e.target.value)} rows={2}
            placeholder="e.g., 3 QBRs completed, champion = Head of Product, coach = VP Engineering"
            className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-500 resize-none" /></div>
          <div><label className="block text-xs text-slate-400 mb-1">Executive Sponsor</label>
          <input value={executiveSponsor} onChange={e => setExecutiveSponsor(e.target.value)} placeholder="e.g., Chief Digital Officer, very engaged"
            className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-500" /></div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={generate} disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
            {loading ? "⚙️ Generating Health Check..." : "📋 Generate Health Check"}</button>
        </div>
        {done && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Customer Health Check</h2>
              <button onClick={() => navigator.clipboard.writeText(result)}
                className="text-xs text-emerald-400 hover:text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-lg">📋 Copy</button>
            </div>
            <div className="space-y-1">{renderMarkdown(result)}</div>
          </div>)}
      </div>
    </main>
  );
}
