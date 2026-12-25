"use client";

import { useEffect, useState } from "react";
import { Trash2, CheckCircle, Archive } from "lucide-react";

interface Msg { id: string; name: string; email: string; subject: string; message: string; status: string; createdAt: string }

export default function AdminMessagesPage() {
  const [items, setItems] = useState<Msg[]>([]);
  async function load() {
    const r = await fetch("/api/admin/messages");
    const d = await r.json();
    setItems(d.items || []);
  }
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, []);

  async function setStatus(id: string, status: "READ" | "UNREAD" | "ARCHIVED") {
    await fetch(`/api/admin/messages/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    await load();
  }
  async function remove(id: string) {
    if (!confirm("Delete this message?")) return;
    await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Contact Messages</h1>
      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="rounded-xl bg-[#101A2B] border border-slate-800 p-8 text-center text-sm text-slate-500">Inbox is empty.</div>
        ) : items.map((m) => (
          <div key={m.id} className="rounded-xl bg-[#101A2B] border border-slate-800 p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-semibold text-white">{m.subject}</h2>
                <p className="text-xs text-slate-400">{m.name} ({m.email}) · {new Date(m.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${m.status === "UNREAD" ? "bg-amber-500/15 text-amber-300" : "bg-slate-800 text-slate-400"}`}>{m.status}</span>
                {m.status !== "READ" && <button onClick={() => setStatus(m.id, "READ")} title="Mark Read" className="text-slate-400 hover:text-emerald-400 cursor-pointer"><CheckCircle size={15} /></button>}
                {m.status !== "ARCHIVED" && <button onClick={() => setStatus(m.id, "ARCHIVED")} title="Archive" className="text-slate-400 hover:text-[#00C9FF] cursor-pointer"><Archive size={15} /></button>}
                <button onClick={() => remove(m.id)} title="Delete" className="text-slate-400 hover:text-rose-400 cursor-pointer"><Trash2 size={15} /></button>
              </div>
            </div>
            <p className="text-sm text-slate-300 whitespace-pre-wrap pt-2 border-t border-slate-800/70">{m.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
