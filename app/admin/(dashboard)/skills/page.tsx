"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";

interface SkillCategory {
  id: string;
  name: string;
}

interface SkillItem {
  id: string;
  categoryId: string;
  name: string;
  isFeatured: boolean;
  isActive: boolean;
  displayOrder: number;
  category: SkillCategory;
}

export default function AdminSkillsPage() {
  const [categories, setCategories] = useState<SkillCategory[]>([]);
  const [items, setItems] = useState<SkillItem[]>([]);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/skills");
    const data = await res.json();
    setCategories(data.categories || []);
    setItems(data.items || []);
    if (!categoryId && data.categories?.[0]?.id) {
      setCategoryId(data.categories[0].id);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !categoryId) return;
    await fetch("/api/admin/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, categoryId, isFeatured, isActive: true, displayOrder: 0 }),
    });
    setName("");
    setIsFeatured(false);
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this skill?")) return;
    await fetch(`/api/admin/skills/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Skills Management</h1>
        <p className="text-sm text-slate-400">Organize competencies by engineering domain (no arbitrary percentages).</p>
      </div>

      <form onSubmit={handleAdd} className="rounded-xl bg-[#101A2B] border border-slate-800 p-5 flex flex-col sm:flex-row gap-3 items-end">
        <div className="flex-1 w-full">
          <label className="cms-label">Skill Name</label>
          <input className="cms-input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Kubernetes" />
        </div>
        <div className="flex-1 w-full">
          <label className="cms-label">Category</label>
          <select className="cms-input" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-300 pb-2.5 shrink-0">
          <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
          Featured
        </label>
        <button type="submit" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold shrink-0 cursor-pointer">
          <Plus size={14} /> Add Skill
        </button>
      </form>

      <div className="grid md:grid-cols-2 gap-4">
        {categories.map((cat) => {
          const catSkills = items.filter((s) => s.categoryId === cat.id);
          return (
            <div key={cat.id} className="rounded-xl bg-[#101A2B] border border-slate-800 p-5">
              <h2 className="font-display font-semibold text-sm text-[#00C9FF] mb-3">
                {cat.name} <span className="text-slate-500 font-mono text-xs">({catSkills.length})</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {catSkills.map((skill) => (
                  <span key={skill.id} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B1322] border border-slate-800 text-xs text-slate-200">
                    {skill.name}
                    <button onClick={() => handleDelete(skill.id)} className="text-slate-500 hover:text-rose-400 cursor-pointer" aria-label={`Delete ${skill.name}`}>
                      <Trash2 size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <span className="hidden"><Save size={1} /></span>
    </div>
  );
}
