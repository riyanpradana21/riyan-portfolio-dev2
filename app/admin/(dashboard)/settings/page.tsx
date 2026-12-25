"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";

const empty = {
  siteName: "RIYAN.DEV",
  siteDescription: "",
  logoText: "RIYAN.DEV",
  faviconUrl: "",
  primaryEmail: "",
  footerText: "",
  defaultSeoTitle: "",
  defaultSeoDesc: "",
  defaultOgImage: "",
  whatsappNumber: "",
  maintenanceMode: false,
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setForm({
            ...empty,
            ...Object.fromEntries(
              Object.entries(d.settings).map(([k, v]) => [k, v ?? (typeof empty[k as keyof typeof empty] === "boolean" ? false : "")])
            ),
          });
        }
      });
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setMsg(res.ok ? "Site settings updated." : "Failed to update settings.");
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="font-display text-2xl font-bold">Site Settings</h1>
      {msg && <div className="px-4 py-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-300">{msg}</div>}
      <form onSubmit={submit} className="rounded-xl bg-[#101A2B] border border-slate-800 p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="cms-label">Site Name</label><input className="cms-input" required value={form.siteName} onChange={(e) => setForm({ ...form, siteName: e.target.value })} /></div>
          <div><label className="cms-label">Logo Text</label><input className="cms-input" required value={form.logoText} onChange={(e) => setForm({ ...form, logoText: e.target.value })} /></div>
          <div><label className="cms-label">Primary Email</label><input className="cms-input" type="email" required value={form.primaryEmail} onChange={(e) => setForm({ ...form, primaryEmail: e.target.value })} /></div>
          <div><label className="cms-label">WhatsApp Number</label><input className="cms-input" value={form.whatsappNumber} onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })} /></div>
        </div>
        <div><label className="cms-label">Site Description</label><textarea className="cms-input" rows={2} required value={form.siteDescription} onChange={(e) => setForm({ ...form, siteDescription: e.target.value })} /></div>
        <div><label className="cms-label">Footer Text</label><input className="cms-input" required value={form.footerText} onChange={(e) => setForm({ ...form, footerText: e.target.value })} /></div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="cms-label">Default SEO Title</label><input className="cms-input" value={form.defaultSeoTitle} onChange={(e) => setForm({ ...form, defaultSeoTitle: e.target.value })} /></div>
          <div><label className="cms-label">Default OG Image URL</label><input className="cms-input" value={form.defaultOgImage} onChange={(e) => setForm({ ...form, defaultOgImage: e.target.value })} /></div>
        </div>
        <div><label className="cms-label">Default SEO Description</label><textarea className="cms-input" rows={2} value={form.defaultSeoDesc} onChange={(e) => setForm({ ...form, defaultSeoDesc: e.target.value })} /></div>
        <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-sm font-semibold cursor-pointer"><Save size={15} /> Save Settings</button>
      </form>
    </div>
  );
}
