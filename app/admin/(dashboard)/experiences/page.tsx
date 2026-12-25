"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Edit3, Save, X } from "lucide-react";

interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  employmentType: string;
  location: string | null;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string | null;
  responsibilities: string | null;
  displayOrder: number;
  isActive: boolean;
}

const emptyForm = {
  company: "",
  position: "",
  employmentType: "FULL_TIME",
  location: "Bali, Indonesia",
  startDate: "2026-01-01",
  endDate: "",
  isCurrent: false,
  description: "",
  responsibilities: "",
  displayOrder: 0,
  isActive: true,
};

export default function AdminExperiencesPage() {
  const [items, setItems] = useState<ExperienceItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/admin/experiences");
    const data = await res.json();
    setItems(data.items || []);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  function openNew() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError("");
  }

  function openEdit(item: ExperienceItem) {
    setEditingId(item.id);
    setForm({
      company: item.company,
      position: item.position,
      employmentType: item.employmentType,
      location: item.location || "",
      startDate: item.startDate.slice(0, 10),
      endDate: item.endDate ? item.endDate.slice(0, 10) : "",
      isCurrent: item.isCurrent,
      description: item.description || "",
      responsibilities: item.responsibilities || "",
      displayOrder: item.displayOrder,
      isActive: item.isActive,
    });
    setShowForm(true);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const url = editingId ? `/api/admin/experiences/${editingId}` : "/api/admin/experiences";
    const method = editingId ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Save failed");
      return;
    }
    setShowForm(false);
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this experience entry?")) return;
    await fetch(`/api/admin/experiences/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Experiences</h1>
          <p className="text-sm text-slate-400">Manage your career timeline.</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold cursor-pointer">
          <Plus size={14} /> Add Experience
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="rounded-xl bg-[#101A2B] border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold">{editingId ? "Edit Experience" : "New Experience"}</h2>
            <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white"><X size={18} /></button>
          </div>
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="cms-label">Company</label><input className="cms-input" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></div>
            <div><label className="cms-label">Position</label><input className="cms-input" required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} /></div>
            <div>
              <label className="cms-label">Employment Type</label>
              <select className="cms-input" value={form.employmentType} onChange={(e) => setForm({ ...form, employmentType: e.target.value })}>
                <option value="FULL_TIME">Full-Time</option>
                <option value="PART_TIME">Part-Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERNSHIP">Internship</option>
                <option value="FREELANCE">Freelance</option>
              </select>
            </div>
            <div><label className="cms-label">Location</label><input className="cms-input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
            <div><label className="cms-label">Start Date</label><input className="cms-input" type="date" required value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div>
            <div><label className="cms-label">End Date</label><input className="cms-input" type="date" disabled={form.isCurrent} value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></div>
            <div><label className="cms-label">Display Order</label><input className="cms-input" type="number" value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })} /></div>
            <div className="flex items-center gap-6 pt-6 text-sm">
              <label className="flex items-center gap-2"><input type="checkbox" checked={form.isCurrent} onChange={(e) => setForm({ ...form, isCurrent: e.target.checked })} /> Current Role</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Active</label>
            </div>
          </div>
          <div><label className="cms-label">Description</label><textarea className="cms-input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div><label className="cms-label">Responsibilities (one per line)</label><textarea className="cms-input" rows={3} value={form.responsibilities} onChange={(e) => setForm({ ...form, responsibilities: e.target.value })} /></div>
          <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-sm font-semibold cursor-pointer"><Save size={15} /> Save</button>
        </form>
      )}

      <div className="rounded-xl bg-[#101A2B] border border-slate-800 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="text-left px-5 py-3">Position / Company</th>
              <th className="text-left px-5 py-3">Period</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-right px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-800/20">
                <td className="px-5 py-3.5">
                  <p className="font-semibold text-white">{item.position}</p>
                  <p className="text-xs text-slate-400">{item.company}</p>
                </td>
                <td className="px-5 py-3.5 font-mono text-xs text-slate-300">
                  {item.startDate.slice(0, 7)} → {item.isCurrent ? "Present" : item.endDate?.slice(0, 7) || "—"}
                </td>
                <td className="px-5 py-3.5">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${item.isActive ? "bg-emerald-500/15 text-emerald-300" : "bg-slate-800 text-slate-400"}`}>
                    {item.isActive ? "ACTIVE" : "HIDDEN"}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right space-x-2">
                  <button onClick={() => openEdit(item)} className="p-1.5 rounded-md text-slate-400 hover:text-[#00C9FF] cursor-pointer"><Edit3 size={15} /></button>
                  <button onClick={() => handleDelete(item.id)} className="p-1.5 rounded-md text-slate-400 hover:text-rose-400 cursor-pointer"><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
