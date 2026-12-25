"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Save, X } from "lucide-react";

interface CertItem {
  id: string;
  name: string;
  issuer: string;
  credentialId: string | null;
  credentialUrl: string | null;
  issueDate: string;
  isActive: boolean;
}

const empty = { name: "", issuer: "", credentialId: "", credentialUrl: "", issueDate: "", description: "", isActive: true, displayOrder: 0 };

export default function AdminCertificationsPage() {
  const [items, setItems] = useState<CertItem[]>([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(empty);

  async function load() {
    const r = await fetch("/api/admin/certifications");
    const d = await r.json();
    setItems(d.items || []);
  }
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/admin/certifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setShow(false);
    setForm(empty);
    await load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this certification?")) return;
    await fetch(`/api/admin/certifications/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Certifications</h1>
          <p className="text-sm text-slate-400">Only add verified certifications you have actually earned.</p>
        </div>
        <button onClick={() => setShow(true)} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold cursor-pointer">
          <Plus size={14} /> Add Certification
        </button>
      </div>

      {show && (
        <form onSubmit={submit} className="rounded-xl bg-[#101A2B] border border-slate-800 p-6 space-y-4">
          <div className="flex justify-between"><h2 className="font-semibold">New Certification</h2><button type="button" onClick={() => setShow(false)}><X size={18} /></button></div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="cms-label">Name</label><input className="cms-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><label className="cms-label">Issuer</label><input className="cms-input" required value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} /></div>
            <div><label className="cms-label">Issue Date</label><input className="cms-input" type="date" required value={form.issueDate} onChange={(e) => setForm({ ...form, issueDate: e.target.value })} /></div>
            <div><label className="cms-label">Credential ID</label><input className="cms-input" value={form.credentialId} onChange={(e) => setForm({ ...form, credentialId: e.target.value })} /></div>
            <div className="sm:col-span-2"><label className="cms-label">Credential URL</label><input className="cms-input" value={form.credentialUrl} onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })} /></div>
          </div>
          <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-sm font-semibold cursor-pointer"><Save size={15} /> Save</button>
        </form>
      )}

      <div className="rounded-xl bg-[#101A2B] border border-slate-800 divide-y divide-slate-800">
        {items.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No certifications added yet.</p>
        ) : items.map((c) => (
          <div key={c.id} className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-white">{c.name}</p>
              <p className="text-xs text-slate-400">{c.issuer} · {c.issueDate.slice(0, 10)}</p>
            </div>
            <button onClick={() => remove(c.id)} className="text-slate-400 hover:text-rose-400 cursor-pointer"><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
