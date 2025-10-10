
import React from "react";
export default function Badge({ tone = "gray", children }: { tone?: "gray" | "green" | "red" | "amber" | "blue"; children: React.ReactNode }) {
  const cls = tone === "green" ? "bg-green-50 text-green-700 border-green-200"
    : tone === "red" ? "bg-red-50 text-red-700 border-red-200"
    : tone === "amber" ? "bg-amber-50 text-amber-700 border-amber-200"
    : tone === "blue" ? "bg-blue-50 text-blue-700 border-blue-200"
    : "bg-gray-50 text-gray-700 border-gray-200";
  return <span className={`badge ${cls}`}>{children}</span>;
}
