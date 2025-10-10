
"use client";
import { LogIn, Lock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Welcome() {
  const { setStage } = useAuth();
  return (
    <div className="min-h-screen grid place-items-center bg-slate-100">
      <div className="text-center max-w-lg mx-auto p-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600 text-white grid place-items-center text-xl font-bold mb-5">TF</div>
        <h1 className="text-3xl font-semibold">Trailer Finalization</h1>
        <p className="mt-2 text-slate-600">Single-batch, full-screen workflow — optimized for speed and clarity.</p>

        <div className="card mt-5 text-left">
          <div className="font-semibold mb-2">What you can do</div>
          <ul className="list-disc pl-5 space-y-1 text-slate-700 text-sm">
            <li>Open a batch and work full‑screen; Exit returns to Home.</li>
            <li>Auto‑pull HOLD trailers when reopening finalized batches.</li>
            <li>Run Final/HO LD reports after Finalize locks inputs.</li>
          </ul>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button className="btn-primary" onClick={() => setStage("login")}><LogIn className="w-4 h-4"/> Sign in</button>
          <button className="btn" onClick={() => setStage("login")}><Lock className="w-4 h-4"/> Sign on</button>
        </div>

        <div className="mt-4 text-xs text-slate-500">Build 10/04 — Sandbox</div>
      </div>
    </div>
  );
}
