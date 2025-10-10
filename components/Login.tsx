
"use client";
import { Shield, X, LogIn } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import React from "react";

export default function Login() {
  const { demoUser, setStage, setUser } = useAuth();
  const [email, setEmail] = React.useState("");
  const [pass, setPass] = React.useState("");
  const [err, setErr] = React.useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === demoUser.email.toLowerCase() && pass === demoUser.password) {
      setUser({ email });
      setStage("home");
    } else {
      setErr("Invalid credentials for demo. Try again.");
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-slate-100">
      <form onSubmit={submit} className="card w-[420px]">
        <div className="flex items-center gap-2 mb-3">
          <Shield className="w-4 h-4"/>
          <div className="font-semibold">Sign in</div>
        </div>
        <label className="text-sm text-slate-600">Email</label>
        <input className="w-full mt-1 mb-3 px-3 py-2 rounded-xl border" value={email} onChange={e=>setEmail(e.target.value)} placeholder={demoUser.email}/>
        <label className="text-sm text-slate-600">Password</label>
        <input type="password" className="w-full mt-1 mb-4 px-3 py-2 rounded-xl border" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••"/>
        {err && <div className="mb-3 text-sm text-red-600">{err}</div>}
        <div className="flex items-center justify-between">
          <button type="button" className="btn" onClick={()=>setStage("welcome")}><X className="w-4 h-4"/> Back</button>
          <button type="submit" className="btn-primary"><LogIn className="w-4 h-4"/> Sign in</button>
        </div>
        <div className="mt-3 text-[11px] text-slate-500">Demo creds configured in Admin → Demo Credentials.</div>
      </form>
    </div>
  );
}
