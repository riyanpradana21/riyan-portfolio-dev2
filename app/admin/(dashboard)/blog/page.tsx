"use client";

import { useEffect, useState } from "react";
import { Plus, Edit3, Trash2, Save, X, ExternalLink } from "lucide-react";
import RichTextEditor from "@/components/admin/RichTextEditor";

interface PostItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImageUrl: string | null;
  categoryId: string | null;
  status: string;
  seoTitle: string | null;
  seoDescription: string | null;
  category: { name: string } | null;
  tags: { tag: { name: string } }[];
}

interface Category {
  id: string;
  name: string;
  type: string;
}

const emptyForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "<p></p>",
  featuredImageUrl: "",
  categoryId: "",
  status: "DRAFT",
  seoTitle: "",
  seoDescription: "",
  tagsInput: "",
};

export default function AdminBlogPage() {
  const [items, setItems] = useState<PostItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  async function load() {
    const [pRes, cRes] = await Promise.all([
      fetch("/api/admin/posts"),
      fetch("/api/admin/categories"),
    ]);
    const pData = await pRes.json();
    const cData = await cRes.json();
    setItems(pData.items || []);
    setCategories((cData.categories || []).filter((c: Category) => c.type === "BLOG"));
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

  function openEdit(post: PostItem) {
    setEditingId(post.id);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      featuredImageUrl: post.featuredImageUrl || "",
      categoryId: post.categoryId || "",
      status: post.status,
      seoTitle: post.seoTitle || "",
      seoDescription: post.seoDescription || "",
      tagsInput: post.tags.map((t) => t.tag.name).join(", "),
    });
    setShowForm(true);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const tags = form.tagsInput.split(",").map((s) => s.trim()).filter(Boolean);
    const url = editingId ? `/api/admin/posts/${editingId}` : "/api/admin/posts";
    const res = await fetch(url, {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, tags, categoryId: form.categoryId || null }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to save article");
      return;
    }
    setShowForm(false);
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this article?")) return;
    await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Blog Articles (Tiptap CMS)</h1>
          <p className="text-sm text-slate-400">Rich text HTML is sanitized server-side before saving & publishing.</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold cursor-pointer">
          <Plus size={14} /> Write Article
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="rounded-xl bg-[#101A2B] border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold">{editingId ? "Edit Article" : "New Article"}</h2>
            <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white"><X size={18} /></button>
          </div>
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="cms-label">Title</label><input className="cms-input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div><label className="cms-label">Slug (optional)</label><input className="cms-input" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></div>
            <div>
              <label className="cms-label">Category</label>
              <select className="cms-input" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
                <option value="">Uncategorized</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="cms-label">Status</label>
              <select className="cms-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
            <div><label className="cms-label">Featured Image URL</label><input className="cms-input" value={form.featuredImageUrl} onChange={(e) => setForm({ ...form, featuredImageUrl: e.target.value })} /></div>
            <div><label className="cms-label">Tags (comma-separated)</label><input className="cms-input" value={form.tagsInput} onChange={(e) => setForm({ ...form, tagsInput: e.target.value })} placeholder="linux, docker, ci-cd" /></div>
          </div>
          <div><label className="cms-label">Excerpt</label><textarea className="cms-input" rows={2} required value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} /></div>
          <div>
            <label className="cms-label">Article Content</label>
            <RichTextEditor
              key={editingId || "new"}
              value={form.content}
              onChange={(html) => setForm((prev) => ({ ...prev, content: html }))}
            />
          </div>
          <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-sm font-semibold cursor-pointer"><Save size={15} /> Save Article</button>
        </form>
      )}

      <div className="rounded-xl bg-[#101A2B] border border-slate-800 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="text-left px-5 py-3">Title</th>
              <th className="text-left px-5 py-3">Category</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-right px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {items.length === 0 ? (
              <tr><td colSpan={4} className="px-5 py-8 text-center text-slate-500">No articles yet.</td></tr>
            ) : items.map((p) => (
              <tr key={p.id} className="hover:bg-slate-800/20">
                <td className="px-5 py-3.5">
                  <p className="font-semibold text-white">{p.title}</p>
                  <p className="text-xs text-slate-500 font-mono">/blog/{p.slug}</p>
                </td>
                <td className="px-5 py-3.5 text-xs text-slate-300">{p.category?.name || "—"}</td>
                <td className="px-5 py-3.5">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${p.status === "PUBLISHED" ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right space-x-2">
                  {p.status === "PUBLISHED" && (
                    <a href={`/blog/${p.slug}`} target="_blank" className="inline-block p-1.5 text-slate-400 hover:text-white"><ExternalLink size={15} /></a>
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
