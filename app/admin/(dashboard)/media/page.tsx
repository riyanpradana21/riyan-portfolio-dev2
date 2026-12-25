"use client";

import { useEffect, useState } from "react";
import { Upload, Trash2, Copy, Check } from "lucide-react";

interface MediaItem {
  id: string;
  originalName: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
}

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function load() {
    const r = await fetch("/api/admin/media");
    const d = await r.json();
    setItems(d.items || []);
  }
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, []);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "general");
    const res = await fetch("/api/admin/media", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (!res.ok) {
      setError(data.error || "Upload failed");
      return;
    }
    e.target.value = "";
    await load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this file permanently?")) return;
    await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
    await load();
  }

  function copy(id: string, url: string) {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Media Library</h1>
          <p className="text-sm text-slate-400">Magic-byte validated uploads (JPG, PNG, WEBP, GIF, PDF · max 5 MB).</p>
        </div>
        <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold cursor-pointer">
          <Upload size={14} /> {uploading ? "Uploading..." : "Upload File"}
          <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} accept="image/jpeg,image/png,image/webp,image/gif,application/pdf" />
        </label>
      </div>
      {error && <div className="px-4 py-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-sm text-rose-300">{error}</div>}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.length === 0 ? (
          <p className="text-sm text-slate-500 col-span-full">No uploaded media files yet.</p>
        ) : items.map((m) => (
          <div key={m.id} className="rounded-xl bg-[#101A2B] border border-slate-800 overflow-hidden flex flex-col">
            <div className="h-36 bg-[#0B1322] flex items-center justify-center overflow-hidden">
              {m.mimeType.startsWith("image/") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={m.url} alt={m.originalName} className="w-full h-full object-cover" />
              ) : (
                <span className="font-mono text-xs text-[#00C9FF]">PDF</span>
              )}
            </div>
            <div className="p-3 space-y-2">
              <p className="text-xs font-medium text-white truncate">{m.originalName}</p>
              <p className="text-[10px] font-mono text-slate-500">{(m.sizeBytes / 1024).toFixed(1)} KB · {m.mimeType}</p>
              <div className="flex items-center justify-between pt-1">
                <button onClick={() => copy(m.id, m.url)} className="inline-flex items-center gap-1 text-[11px] text-[#00C9FF] cursor-pointer">
                  {copiedId === m.id ? <Check size={12} /> : <Copy size={12} />} {copiedId === m.id ? "Copied" : "Copy URL"}
                </button>
                <button onClick={() => remove(m.id)} className="text-slate-500 hover:text-rose-400 cursor-pointer"><Trash2 size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
