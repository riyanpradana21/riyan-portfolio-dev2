"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Category { id: string; name: string; slug: string; type: string }

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [type, setType] = useState<"PROJECT" | "BLOG">("BLOG");

  async function load() {
    const r = await fetch("/api/admin/categories");
    const d = await r.json();
    setCategories(d.categories || []);
  }
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, type }),
    });
    setName("");
    await load();
  }

  async function remove(id: string) {
    await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <h1 className="font-display text-2xl font-bold">Categories</h1>
      <form onSubmit={add} className="rounded-xl bg-[#101A2B] border border-slate-800 p-5 flex flex-col sm:flex-row gap-3 items-end">
        <div className="flex-1 w-full"><label className="cms-label">Name</label><input className="cms-input" required value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="w-full sm:w-44"><label className="cms-label">Type</label><select className="cms-input" value={type} onChange={(e) => setType(e.target.value as "PROJECT" | "BLOG")}><option value="BLOG">Blog</option><option value="PROJECT">Project</option></select></div>
        <button type="submit" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold cursor-pointer"><Plus size={14} /> Add</button>
      </form>
      <div className="grid sm:grid-cols-2 gap-4">
        {(["PROJECT", "BLOG"] as const).map((t) => (
          <div key={t} className="rounded-xl bg-[#101A2B] border border-slate-800 p-5">
            <h2 className="font-semibold text-sm text-[#00C9FF] mb-3">{t} Categories</h2>
            <div className="space-y-2">
              {categories.filter((c) => c.type === t).map((c) => (
                <div key={c.id} className="flex items-center justify-between text-xs bg-[#0B1322] border border-slate-800 rounded-lg px-3 py-2">
                  <span>{c.name} <span className="text-slate-500 font-mono">({c.slug})</span></span>
                  <button onClick={() => remove(c.id)} className="text-slate-500 hover:text-rose-400 cursor-pointer"><Trash2 size={13} /></button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
