"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Save, X } from "lucide-react";

interface Testimonial { id: string; name: string; position: string; company: string; message: string; isVisible: boolean }

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: "", position: "", company: "", message: "", isVisible: true, displayOrder: 0 });

  async function load() {
    const r = await fetch("/api/admin/testimonials");
    const d = await r.json();
    setItems(d.items || []);
  }
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/admin/testimonials", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setShow(false);
    setForm({ name: "", position: "", company: "", message: "", isVisible: true, displayOrder: 0 });
    await load();
  }

  async function remove(id: string) {
    await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Testimonials</h1>
        <button onClick={() => setShow(true)} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold cursor-pointer"><Plus size={14} /> Add</button>
      </div>
      {show && (
        <form onSubmit={submit} className="rounded-xl bg-[#101A2B] border border-slate-800 p-6 space-y-4">
          <div className="flex justify-between"><h2 className="font-semibold">New Testimonial</h2><button type="button" onClick={() => setShow(false)}><X size={18} /></button></div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div><label className="cms-label">Name</label><input className="cms-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><label className="cms-label">Position</label><input className="cms-input" required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} /></div>
            <div><label className="cms-label">Company</label><input className="cms-input" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></div>
          </div>
          <div><label className="cms-label">Message</label><textarea className="cms-input" rows={3} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
          <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-sm font-semibold cursor-pointer"><Save size={15} /> Save</button>
        </form>
      )}
      <div className="rounded-xl bg-[#101A2B] border border-slate-800 divide-y divide-slate-800">
        {items.length === 0 ? <p className="p-6 text-sm text-slate-500">No testimonials yet.</p> : items.map((t) => (
          <div key={t.id} className="p-5 flex justify-between gap-4">
            <div><p className="font-semibold text-white">{t.name} <span className="text-xs font-normal text-slate-400">· {t.position}, {t.company}</span></p><p className="text-sm text-slate-300 mt-1">{t.message}</p></div>
            <button onClick={() => remove(t.id)} className="text-slate-500 hover:text-rose-400 cursor-pointer"><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
