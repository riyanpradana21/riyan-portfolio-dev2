"use client";

import { useEffect, useState } from "react";
import { Plus, Edit3, Trash2, Save, X, ExternalLink } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  thumbnailUrl: string | null;
  categoryId: string | null;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  projectStatus: string;
  status: string;
  isFeatured: boolean;
  displayOrder: number;
  seoTitle: string | null;
  seoDescription: string | null;
  category: { id: string; name: string } | null;
  technologies: { technology: { name: string } }[];
}

interface Category {
  id: string;
  name: string;
  type: string;
}

const emptyForm = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  thumbnailUrl: "/images/project.jpeg",
  categoryId: "",
  githubUrl: "",
  liveDemoUrl: "",
  projectStatus: "COMPLETED",
  status: "DRAFT",
  isFeatured: false,
  displayOrder: 0,
  seoTitle: "",
  seoDescription: "",
  techInput: "",
};

export default function AdminProjectsPage() {
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  async function load() {
    const [pRes, cRes] = await Promise.all([
      fetch(`/api/admin/projects?q=${encodeURIComponent(search)}`),
      fetch("/api/admin/categories"),
    ]);
    const pData = await pRes.json();
    const cData = await cRes.json();
    setItems(pData.items || []);
    setCategories((cData.categories || []).filter((c: Category) => c.type === "PROJECT"));
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [search]);

  function openNew() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError("");
  }

  function openEdit(p: ProjectItem) {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      summary: p.summary,
      description: p.description,
      thumbnailUrl: p.thumbnailUrl || "",
      categoryId: p.categoryId || "",
      githubUrl: p.githubUrl || "",
      liveDemoUrl: p.liveDemoUrl || "",
      projectStatus: p.projectStatus,
      status: p.status,
      isFeatured: p.isFeatured,
      displayOrder: p.displayOrder,
      seoTitle: p.seoTitle || "",
      seoDescription: p.seoDescription || "",
      techInput: p.technologies.map((t) => t.technology.name).join(", "),
    });
    setShowForm(true);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const technologies = form.techInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = { ...form, technologies, categoryId: form.categoryId || null };
    const url = editingId ? `/api/admin/projects/${editingId}` : "/api/admin/projects";
    const res = await fetch(url, {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to save project");
      return;
    }
    setShowForm(false);
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project?")) return;
    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Projects Management</h1>
          <p className="text-sm text-slate-400">Draft, preview, publish, and feature engineering projects.</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold cursor-pointer">
          <Plus size={14} /> New Project
        </button>
      </div>

      <input
        className="cms-input max-w-sm"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {showForm && (
        <form onSubmit={handleSubmit} className="rounded-xl bg-[#101A2B] border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold">{editingId ? "Edit Project" : "Create Project"}</h2>
            <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white"><X size={18} /></button>
          </div>
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="cms-label">Title</label><input className="cms-input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div><label className="cms-label">Slug (optional)</label><input className="cms-input" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" /></div>
            <div>
              <label className="cms-label">Category</label>
              <select className="cms-input" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
                <option value="">Uncategorized</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="cms-label">Publication Status</label>
              <select className="cms-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
            <div>
              <label className="cms-label">Project Status</label>
              <select className="cms-input" value={form.projectStatus} onChange={(e) => setForm({ ...form, projectStatus: e.target.value })}>
                <option value="PLANNING">Planning</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
                <option value="MAINTENANCE">Maintenance</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
            <div><label className="cms-label">Thumbnail URL</label><input className="cms-input" value={form.thumbnailUrl} onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })} /></div>
            <div><label className="cms-label">GitHub URL</label><input className="cms-input" value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} /></div>
            <div><label className="cms-label">Live Demo URL</label><input className="cms-input" value={form.liveDemoUrl} onChange={(e) => setForm({ ...form, liveDemoUrl: e.target.value })} /></div>
            <div className="sm:col-span-2"><label className="cms-label">Technologies (comma-separated)</label><input className="cms-input" value={form.techInput} onChange={(e) => setForm({ ...form, techInput: e.target.value })} placeholder="Docker, Proxmox, Linux, Grafana" /></div>
          </div>
          <div><label className="cms-label">Summary</label><textarea className="cms-input" rows={2} required value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></div>
          <div><label className="cms-label">Full Description</label><textarea className="cms-input" rows={5} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
            Featured on Homepage
          </label>
          <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-sm font-semibold cursor-pointer"><Save size={15} /> Save Project</button>
        </form>
      )}

      <div className="rounded-xl bg-[#101A2B] border border-slate-800 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="text-left px-5 py-3">Project</th>
              <th className="text-left px-5 py-3">Category</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-right px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {items.map((p) => (
              <tr key={p.id} className="hover:bg-slate-800/20">
                <td className="px-5 py-3.5">
                  <p className="font-semibold text-white">{p.title} {p.isFeatured && <span className="ml-1 text-[10px] font-mono text-[#00C9FF]">★</span>}</p>
                  <p className="text-xs text-slate-500 font-mono">/projects/{p.slug}</p>
                </td>
                <td className="px-5 py-3.5 text-xs text-slate-300">{p.category?.name || "—"}</td>
                <td className="px-5 py-3.5">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${p.status === "PUBLISHED" ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right space-x-2">
                  {p.status === "PUBLISHED" && (
                    <a href={`/projects/${p.slug}`} target="_blank" className="inline-block p-1.5 text-slate-400 hover:text-white"><ExternalLink size={15} /></a>
                  )}
                  <button onClick={() => openEdit(p)} className="p-1.5 text-slate-400 hover:text-[#00C9FF] cursor-pointer"><Edit3 size={15} /></button>
                  <button onClick={() => handleDelete(p.id)} className="p-1.5 text-slate-400 hover:text-rose-400 cursor-pointer"><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
