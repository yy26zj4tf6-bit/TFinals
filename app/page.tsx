
"use client";
import { useAuth } from "@/contexts/AuthContext";
import Welcome from "@/components/Welcome";
import Login from "@/components/Login";
import Home from "@/components/Home";

export default function Page() {
  const { user, stage } = useAuth();
  if (stage === "welcome") return <Welcome />;
  if (!user) return <Login />;
  return <Home />;
}
