
"use client";
import React, { createContext, useContext, useMemo, useState } from "react";

type User = { email: string } | null;
type DemoUser = { email: string; password: string };

type Ctx = {
  user: User;
  setUser: (u: User) => void;
  demoUser: DemoUser;
  setDemoUser: (d: DemoUser) => void;
  stage: "welcome" | "login" | "home";
  setStage: (s: "welcome" | "login" | "home") => void;
};

const AuthCtx = createContext<Ctx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [demoUser, setDemoUser] = useState<DemoUser>({ email: "admin@tf.local", password: "demo123" });
  const [stage, setStage] = useState<"welcome" | "login" | "home">("welcome");
  const value = useMemo(() => ({ user, setUser, demoUser, setDemoUser, stage, setStage }), [user, demoUser, stage]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used inside provider");
  return ctx;
}
