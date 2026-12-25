"use client";

import { useState } from "react";
import { KeyRound } from "lucide-react";

export default function AdminUsersSecurityPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const res = await fetch("/api/auth/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg({ type: "err", text: data.error || "Failed to update password" });
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setMsg({ type: "ok", text: "Password updated successfully." });
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="font-display text-2xl font-bold">Security & Password</h1>
        <p className="text-sm text-slate-400">Single-administrator mode is enabled. Public registration is disabled.</p>
      </div>
      {msg && (
        <div className={`px-4 py-3 rounded-lg text-sm border ${msg.type === "ok" ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300" : "bg-rose-500/10 border-rose-500/30 text-rose-300"}`}>
          {msg.text}
        </div>
      )}
      <form onSubmit={submit} className="rounded-xl bg-[#101A2B] border border-slate-800 p-6 space-y-4">
        <div><label className="cms-label">Current Password</label><input className="cms-input" type="password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} /></div>
        <div><label className="cms-label">New Password (min 8 chars)</label><input className="cms-input" type="password" minLength={8} required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} /></div>
        <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-sm font-semibold cursor-pointer">
          <KeyRound size={15} /> Update Password
        </button>
      </form>
    </div>
  );
}
