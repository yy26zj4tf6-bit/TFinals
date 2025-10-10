
"use client";
import { Settings, PanelsTopLeft, RefreshCw, FileText, FolderOpen, Users, LogOut, Search } from "lucide-react";
import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { BATCHES } from "@/lib/data";
import Badge from "@/components/Badge";

export default function Home() {
  const { setUser } = useAuth();
  const [query, setQuery] = React.useState("");

  const filtered = query.trim() ? BATCHES.filter((b) => String(b.id).includes(query.trim())) : BATCHES;
  const sl_121_125 = BATCHES.filter((b) => b.id >= 121 && b.id <= 125).flatMap((b) => b.trailers).filter((t) => t.status === "SL").length;
  const h_all = BATCHES.flatMap((b) => b.trailers).filter((t) => t.status === "H").length;

  return (
    <div className="min-h-screen">
      <div className="sticky top-0 z-10 bg-white/70 backdrop-blur border-b">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600" />
            <div>
              <div className="text-sm text-slate-500">Trailer Finalization</div>
              <div className="font-semibold text-slate-800">Home</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="card p-2 inline-flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-500" />
              <input className="outline-none text-sm placeholder:text-slate-400" placeholder="Find batch (e.g., 123)" value={query} onChange={(e)=>setQuery(e.target.value)} />
            </div>
            <button className="btn"><PanelsTopLeft className="w-4 h-4" /> All Batches</button>
            <button className="btn"><Settings className="w-4 h-4" /> Admin</button>
            <button className="btn" onClick={() => setUser(null)}><LogOut className="w-4 h-4"/> Sign out</button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-6 space-y-4 pb-24">
        <div className="grid grid-cols-3 gap-4">
          <div className="card"><div className="text-sm text-slate-600">SL Count (121–125)</div><div className="mt-1 text-3xl font-semibold">{sl_121_125}</div></div>
          <div className="card"><div className="text-sm text-slate-600">Hold Count (121–126)</div><div className="mt-1 text-3xl font-semibold">{h_all}</div></div>
          <div className="card"><div className="text-sm text-slate-600">Active Recipients</div><div className="mt-1 text-3xl font-semibold">2</div></div>
        </div>

        {filtered.map((b) => {
          const msRemain = b.trailers.filter((t) => t.mustShip && t.status !== "SL").length;
          const sl = b.trailers.filter((t) => t.status === "SL").length;
          const h = b.trailers.filter((t) => t.status === "H").length;
          const isClosed = b.status === "Closed";
          return (
            <div key={b.id} className="card relative">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs text-slate-500">Batch</div>
                  <div className="text-lg font-semibold text-slate-800">{b.id}</div>
                  <div className="mt-1 text-xs text-slate-500">{isClosed ? "Closed" : `Open date: ${new Date(b.openDate).toLocaleString()}`}</div>
                </div>
                <div className="text-right">
                  <div className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${isClosed ? "bg-slate-50 text-slate-700 border-slate-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`}>{isClosed ? "Closed" : "Open"}</div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <Badge tone="amber">MS Remaining: {msRemain}</Badge>
                <Badge tone="green">SL: {sl}</Badge>
                <Badge tone="red">H: {h}</Badge>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button className="btn-primary"><FolderOpen className="w-4 h-4"/> Open Batch</button>
                <button className="btn"><FileText className="w-4 h-4"/> Run Report</button>
                <button className="btn"><Users className="w-4 h-4"/> Send Report Recipients</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
